export function onRequestGet({ request }) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");

  if (!id || !/^[a-zA-Z0-9_-]{1,40}$/.test(id)) {
    return new Response("ID tidak valid", {
      status: 400
    });
  }

  return new Response(`ID halaman: ${id}`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}