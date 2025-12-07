export default async function Page() {
  const req = await fetch("https://jsonbek.uz/api/posts?style=comedy", {
    cache: "no-store",
  });

  if (!req.ok) {
    return <h1>API ERROR: {req.status}</h1>;
  }
  const data = await req.json();

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.body}</p>
          <small>{item.author}</small>
        </div>
      ))}
    </div>
  );
}
