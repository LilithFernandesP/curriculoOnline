export async function GET(request) {
    const res = await fetch(`https://api.github.com/users/LilithFernandesP/repos`);
    const data = await res.json();
    return Response.json(data);
}
