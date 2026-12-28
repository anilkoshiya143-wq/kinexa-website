export const config = { matcher: "/:path*" };

export default function middleware(request) {
  const country = (request.headers.get("x-vercel-ip-country") || "").toUpperCase();
  if (country === "IN" || country === "PK") {
    return new Response("This website is not available in your region.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
    });
  }
}
