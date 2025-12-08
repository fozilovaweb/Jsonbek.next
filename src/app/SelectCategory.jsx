"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";

export default function SelectCategory({ defaultValue }) {
  return (
    <Select
      defaultValue={defaultValue}
      onValueChange={(v) => {
        window.location.search = `?style=${v}`;
      }}
    >
      <SelectTrigger className="w-[180px] rounded-[16px] border border-gray-300 shadow-md bg-white/80 backdrop-blur-sm">
        <SelectValue />
      </SelectTrigger>

      <SelectContent className="rounded-[16px] shadow-lg bg-white/90 backdrop-blur-sm">
        <SelectGroup>
          <SelectItem value="drama">Drama</SelectItem>
          <SelectItem value="romance">Romantika</SelectItem>
          <SelectItem value="comedy">Komediya</SelectItem>
          <SelectItem value="adventure">Sarguzasht</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
