import MainLogo from "./MainLogo";
import Tools from "./Tools";
import SearchBar from "./SearchBar";
import Suggestions from "./Suggestions";
import type { Tool } from "../types";

export type SearchSectionProps = {
  tools: Tool[];
};

export default function SearchSection({ tools }: SearchSectionProps) {
  return (
    <section className="search-section">
      <MainLogo />
      <div className="search-section__main">
        <Tools tools={tools} />
        <SearchBar />
        <Suggestions />
      </div>
    </section>
  );
}
