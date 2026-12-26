// Runs only for /audio/* (see run_worker_first in wrangler.jsonc). Every other file is served
// directly by Cloudflare. Static assets ignore Range requests, but Safari needs them to play
// audio and all browsers need them to jump to a page, so this answers with the requested part.

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 200) return response;

    const headers = new Headers(response.headers);
    headers.set("Accept-Ranges", "bytes");

    const range = request.headers.get("Range");
    const ifRange = request.headers.get("If-Range");
    const rangeIsStale = ifRange !== null && ifRange !== headers.get("ETag");
    if (request.method !== "GET" || range === null || rangeIsStale) {
      return new Response(response.body, { status: 200, headers });
    }

    const wanted = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!wanted || (wanted[1] === "" && wanted[2] === "")) {
      return new Response(response.body, { status: 200, headers });
    }

    const file = await response.arrayBuffer();
    const size = file.byteLength;
    let start;
    let end;
    if (wanted[1] === "") {
      // "bytes=-500" means the last 500 bytes.
      start = Math.max(size - Number(wanted[2]), 0);
      end = size - 1;
    } else {
      start = Number(wanted[1]);
      end = wanted[2] === "" ? size - 1 : Math.min(Number(wanted[2]), size - 1);
      if (wanted[2] !== "" && Number(wanted[2]) < start) {
        return new Response(file, { status: 200, headers });
      }
    }

    if (start >= size) {
      headers.set("Content-Range", `bytes */${size}`);
      headers.delete("Content-Length");
      return new Response(null, { status: 416, headers });
    }

    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(file.slice(start, end + 1), { status: 206, headers });
  },
};
