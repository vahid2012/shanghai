export async function onRequest(context) {
  const pathname = new URL(context.request.url).pathname;
  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    // Keep the original path if the URL contains malformed encoding.
  }

  const normalizedPath = decodedPath.replace(/\\/+$/, "");
  const legacySpamPath =
    "/راهنمای-جامع-استعلام-چک-برگشتی-بانک-مه";

  if (normalizedPath === legacySpamPath) {
    return new Response("410 Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow, noarchive",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  return context.next();
}
