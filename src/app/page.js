import { Heart, Pen } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
export default async function page() {
  const req = await fetch("https://jsonbek.uz/api/posts?style=comedy", {
    cache: "no-store",
  });
  if (!req.ok) {
    return <h1>API ERROR: {req.status}</h1>;
  }
  const data = await req.json();
  return (
    <div className="w-full flex flex-col ">
      <div className="w-full flex flex-row justify-between items-center p-4 mb-5 bg-primary-foreground rounded-[16px] shadow-lg backdrop-blur-md bg-opacity-80 transition-transform transition-colors duration-300 hover:translate-y-2 hover:bg-ambe">
        <h2 className="text-[32px] font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
          Jsonbek
        </h2>{" "}
        <Select>
          <SelectTrigger className="min-w-[180px] w-[180px] rounded-[16px] border border-gray-300 shadow-md bg-white/80 backdrop-blur-sm">
            <SelectValue placeholder="Comedy" />
          </SelectTrigger>{" "}
          <SelectContent className="rounded-[16px] shadow-lg bg-white/90 backdrop-blur-sm">
            <SelectGroup>
              <SelectItem value="drama">Drama</SelectItem>
              <SelectItem value="romance">Romantika</SelectItem>
              <SelectItem value="comedy">Comediya</SelectItem>
              <SelectItem value="adventure">Sarguzasht</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>{" "}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item) => (
          <Card
            key={item.id}
            className="rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm"
          >
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">
                {item.title}
              </CardTitle>
              <CardDescription className="text-gray-600">
                {item.category.toUpperCase()} • {item.date}
              </CardDescription>
              <div className="flex items-center gap-1 text-sm text-purple-600 font-medium">
                <Pen className="w-4 h-4" /> {item.author}
              </div>
            </CardHeader>
            <CardContent>
              {" "}
              <p className="text-gray-700 leading-relaxed">{item.body}</p>{" "}
            </CardContent>{" "}
            <CardFooter className="flex justify-between items-center text-sm text-gray-500">
              {" "}
              <div className="flex items-center gap-1">
                {" "}
                <Heart className="w-5 h-5 text-red-500" />{" "}
                <span>{item.likes}</span>{" "}
              </div>
              <span>#ID: {item.id}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
