"""Record the "Listen" audio for stories with the free Kokoro voice model (Apache 2.0).

Setup:
  pip install kokoro-onnx soundfile        (ffmpeg must be installed too)
  Download kokoro-v1.0.onnx and voices-v1.0.bin into MODEL_DIR from
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0

Usage, from noorbedtime-app/:
  MODEL_DIR=/path/to/models python scripts/make-story-audio.py --missing
  MODEL_DIR=/path/to/models python scripts/make-story-audio.py baby-musa-in-the-river [more slugs]

Writes public/audio/<voice>/<slug>.mp3, and the second each page starts at to
lib/story-audio.json. Run it again for a story whenever its text changes.
"""
import json
import os
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro

APP = Path(__file__).resolve().parent.parent
STORIES = APP.parent / "stories"
INDEX = APP / "lib" / "story-audio.json"
VOICES = {"heart": "af_heart", "puck": "am_puck"}
SPEED = 0.85
PAUSE_SECONDS = 1.3

model: Kokoro | None = None  # loaded once per worker process

# The model misreads Arabic names ("Musa" as "Myusa", "Nuh" as "nut" without the t).
# Each is written here as it should sound. Add every new name before recording a story.
SOUNDS = {
    "Abdullah": "ɑːbdʊlˈɑː",
    "adhan": "ɑːðˈɑːn",
    "Aisha": "ˈɑːiːʃə",
    "Akbar": "ˈɑːkbɑːɹ",
    "al-Kursi": "əl kˈʊɹsi",
    "al-Qadr": "əl kˈɑːdəɹ",
    "Al-Yasa": "ˌɑːl jˈɑːsɑː",
    "Alhamdulillah": "ɑːlhˌɑːmdʊlɪlˈɑː",
    "Allah": "əlˈɑː",
    "Allahu": "əlˈɑːhuː",
    "Amal": "əmˈɑːl",
    "Ameen": "ɑːmˈiːn",
    "Amin": "ɑːmˈiːn",
    "Amina": "əmˈiːnə",
    "Amir": "əmˈiːɹ",
    "Amira": "əmˈiːɹə",
    "Ammar": "ɑːmˈɑːɹ",
    "an-Najjar": "ˌɑːn nɑːdʒˈɑːɹ",
    "Anisa": "ənˈiːsə",
    "Ansar": "ɑːnsˈɑːɹ",
    "Ar-Rayyan": "ˌɑːɹ ɹaɪjˈɑːn",
    "Ar-Rubayyi": "ˌɑːɹ ɹʊbˈaɪjɪ",
    "Asad": "ˈɑːsɑːd",
    "Ashura": "ɑːʃˈuːɹə",
    "Ayat": "ˈɑːjɑːt",
    "Ba'l": "bˈɑːl",
    "Bakr": "bˈɑːkəɹ",
    "Banu": "bˈɑːnuː",
    "Bayruha": "beɪɹˈuːhɑː",
    "Bilal": "bɪlˈɑːl",
    "Bismillah": "bɪsmɪlˈɑː",
    "Dawud": "dɑːwˈuːd",
    "Dhul-Kifl": "ðʊl kˈɪfəl",
    "Dhul-Qarnayn": "ðˌʊl kɑːɹnˈeɪn",
    "Eid": "ˈiːd",
    "Fajr": "fˈɑːdʒəɹ",
    "Hajar": "hˈɑːdʒɑːɹ",
    "Harun": "hɑːɹˈuːn",
    "Hassan": "hˈɑːsɑːn",
    "Hira": "hˈiːɹɑː",
    "Hud": "hˈuːd",
    "Hurayrah": "hʊɹˈaɪɹə",
    "Iblis": "ɪblˈiːs",
    "Ibrahim": "ˌɪbɹɑːhˈiːm",
    "Idris": "ɪdɹˈiːs",
    "Iftar": "ɪftˈɑːɹ",
    "Ilyas": "ɪljˈɑːs",
    "Imam": "ɪmˈɑːm",
    "Insha'Allah": "ɪnʃˌɑː əlˈɑː",
    "Ishaq": "ɪshˈɑːk",
    "Ismail": "ˌɪsmɑːˈiːl",
    "Jabir": "dʒˈɑːbɪɹ",
    "Jibril": "dʒɪbɹˈiːl",
    "Khadijah": "kədˈiːdʒə",
    "Laylat": "lˈeɪlɑːt",
    "Luqman": "lʊkmˈɑːn",
    "Madinah": "mədˈiːnə",
    "Madyan": "mˈɑːdjɑːn",
    "Makkah": "mˈɑːkə",
    "Marwah": "mˈɑːɹwə",
    "Maryam": "mˈɑːɹjɑːm",
    "Mas'ud": "mɑːsˈuːd",
    "Muhammad": "mʊhˈɑːməd",
    "Musa": "mˈuːsə",
    "Noura": "nˈuːɹə",
    "Nubi": "nˈuːbi",
    "Nuh": "nˈuː",
    "Quran": "kʊɹˈɑːn",
    "Quranic": "kʊɹˈɑːnɪk",
    "Rumah": "ɹˈuːmə",
    "Safa": "sˈɑːfɑː",
    "Salih": "sˈɑːli",
    "Samir": "səmˈiːɹ",
    "Shaytan": "ʃeɪtˈɑːn",
    "Shh": "ʃː",
    "Shu'ayb": "ʃuːˈeɪb",
    "SubhanAllah": "sʊbhˌɑːn əlˈɑː",
    "Suffah": "sˈuːfə",
    "suhoor": "sʊhˈuːɹ",
    "sujood": "sʊdʒˈuːd",
    "Sujood": "sʊdʒˈuːd",
    "Sulayman": "sˌuːleɪmˈɑːn",
    "Talha": "tˈɑːlhə",
    "Talut": "tɑːlˈuːt",
    "Tariq": "tˈɑːɹɪk",
    "Thamud": "θɑːmˈuːd",
    "Umar": "ˈuːmɑːɹ",
    "Umayr": "ʊmˈeɪɹ",
    "Ustadh": "ʊstˈɑːð",
    "Uthman": "ʊθmˈɑːn",
    "Yahya": "jˈɑːhjɑː",
    "Yaqub": "jɑːkˈuːb",
    "Yunus": "jˈuːnʊs",
    "Yusuf": "jˈuːsʊf",
    "Zakariya": "zˌækəɹˈiːjə",
    "Zamzam": "zˈɑːmzɑːm",
    "Zara": "zˈɑːɹə",
}
# Checked: the model already says these well.
SOUNDS_FINE = set(
    """Aad Abu Adam Ali Baba Bedouin Canaan Hamza Islamic Jamal Judi Laila Layla Mama Muslim Muslims
    Noor Noorville Omar Pharaoh Ramadan Sama Sami Sheikh Yasmin Zahra Zayd""".split()
)

# Changed for the voice only. Arabic from the Quran is never read by the AI voice:
# the parent reads it from the page.
SPOKEN_INSTEAD = {
    "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.": "You can read the prayer together, on this page.",
    " ﷺ": ", peace be upon him,",
    "—": ", ",
    "’": "'",
}

WORD = r"(?<![\w-])(?<!\w'){}(?![\w-]|'(?!s\b))"


def to_phonemes(kokoro: Kokoro, text: str) -> str:
    for written, spoken in SPOKEN_INSTEAD.items():
        text = text.replace(written, spoken)
    say = lambda words: kokoro.tokenizer.phonemize(words, "en-us")
    phonemes = say(text)
    # Longest first, so SubhanAllah is handled before Allah.
    for name in sorted(SOUNDS, key=len, reverse=True):
        expected = len(re.findall(WORD.format(name), text))
        if not expected:
            continue
        wrong = {say(name), say(name + "'s")[:-1]}
        pattern = "|".join(re.escape(w) for w in sorted(wrong, key=len, reverse=True))
        pattern = re.sub("ə(?=$|[|])", "[əɚ]", pattern)  # "Amira ran" links the two words with an r
        phonemes, found = re.subn(rf"(?<!\w)(?:{pattern})(?=[zs]?(?!\w))", SOUNDS[name], phonemes)
        if found != expected:
            raise SystemExit(f"{name}: {expected} in the text, {found} corrected.\n{text}\n{phonemes}")
    return phonemes


def record(kokoro: Kokoro, story: dict, voice: str) -> list[float]:
    texts = [p["text"] for p in story["pages"]]
    chunks, starts, seconds = [], [], 0.0
    for i, text in enumerate([story["title"] + ".", *texts]):
        # The title is read as part of page 1.
        if i != 1:
            starts.append(round(seconds, 2))
        audio, rate = kokoro.create(
            to_phonemes(kokoro, text), voice=VOICES[voice], speed=SPEED, lang="en-us", is_phonemes=True
        )
        chunks += [audio, np.zeros(int(rate * PAUSE_SECONDS), dtype=audio.dtype)]
        seconds += len(audio) / rate + PAUSE_SECONDS
    full = np.concatenate(chunks)
    # Some voices go past full volume, which would crackle.
    full = full * min(1, 0.9 / np.abs(full).max())

    out = APP / "public" / "audio" / voice / f"{story['slug']}.mp3"
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = f"{tmp}/story.wav"
        sf.write(wav, full, rate)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-19:TP=-2",
             "-ar", "24000", "-ac", "1", "-b:a", "48k", str(out)],
            check=True,
        )
    return starts


def load_model() -> Kokoro:
    models = Path(os.environ["MODEL_DIR"])
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1  # one story per processor core is faster than sharing cores
    session = ort.InferenceSession(str(models / "kokoro-v1.0.onnx"), options, providers=["CPUExecutionProvider"])
    return Kokoro.from_session(session, str(models / "voices-v1.0.bin"))


def record_story(job: tuple[str, str]) -> tuple[str, str, list[float]]:
    global model
    model = model or load_model()
    slug, voice = job
    return slug, voice, record(model, load_story(slug), voice)


def load_story(slug: str) -> dict:
    return json.loads((STORIES / f"{slug}.json").read_text())


def main() -> None:
    slugs = sys.argv[1:]
    if slugs == ["--missing"]:
        done = json.loads(INDEX.read_text()) if INDEX.exists() else {}
        slugs = [f.stem for f in sorted(STORIES.glob("*.json")) if f.stem not in done]
    # Check every name before spending minutes on recording.
    checker = load_model()
    for slug in slugs:
        story = load_story(slug)
        for text in [story["title"], *(p["text"] for p in story["pages"])]:
            to_phonemes(checker, text)

    jobs = [(slug, voice) for slug in slugs for voice in VOICES]
    finished: dict[str, dict] = {}
    saved = 0
    with ProcessPoolExecutor() as pool:
        for done in as_completed([pool.submit(record_story, job) for job in jobs]):
            slug, voice, starts = done.result()
            finished.setdefault(slug, {})[voice] = starts
            if len(finished[slug]) == len(VOICES):
                index = json.loads(INDEX.read_text()) if INDEX.exists() else {}
                index[slug] = {v: finished[slug][v] for v in VOICES}
                lines = ",\n".join(f"  {json.dumps(k)}: {json.dumps(index[k])}" for k in sorted(index))
                INDEX.write_text("{\n" + lines + "\n}\n")
                saved += 1
                print(f"{saved}/{len(slugs)} {slug}", flush=True)


if __name__ == "__main__":
    main()
