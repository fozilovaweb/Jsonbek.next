import SelectCategory from "./SelectCategory";
import YourPage from "./YourPage";

export default async function Page(props) {
  const searchParams = await props.searchParams;
  const category = searchParams.style || "comedy";

  const req = await fetch(`https://jsonbek.uz/api/posts?style=${category}`, {
    cache: "no-store",
  });

  const data = await req.json();

  return <YourPage category={category} data={data} />;
}
