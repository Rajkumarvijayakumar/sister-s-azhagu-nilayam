export async function onRequest(context) {
  const { request } = context;
  const range = request.headers.get('Range');
  const isVideo = new URL(request.url).pathname.endsWith('.mp4');
  const match = range && range.match(/^bytes=(\d*)-(\d*)$/);
  if (!isVideo || request.method !== 'GET' || !match || (!match[1] && !match[2])) {
    return context.next();
  }

  const file = await context.next(new Request(request.url));
  if (file.status !== 200) return file;

  const data = await file.arrayBuffer();
  const size = data.byteLength;
  let start = match[1] ? Number(match[1]) : Math.max(size - Number(match[2]), 0);
  let end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;

  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }

  const headers = new Headers(file.headers);
  headers.delete('Content-Encoding');
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(data.slice(start, end + 1), { status: 206, headers });
}
