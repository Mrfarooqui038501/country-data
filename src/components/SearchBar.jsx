import { Search } from "lucide-react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div
      className="
        flex items-center
        bg-white dark:bg-[#2b3945]
        px-6 py-4 rounded-md w-full md:w-120 shadow
      "
    >
      <Search className="mr-4 text-[#111517] dark:text-white" size={18} />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a country..."
        className="
    bg-transparent outline-none w-full
    text-[#111517] dark:text-white
    placeholder:text-gray-400 dark:placeholder:text-gray-300
  "
      />
    </div>
  );
};

export default SearchBar;
