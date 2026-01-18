const SortSelect = ({ sortBy, setSortBy }) => {
  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="bg-white dark:bg-[#2b3945] text-[#111517] dark:text-white px-6 py-4 rounded-md shadow w-60"
    >
      <option value="none">Sort By</option>
      <option value="population-asc">Population ↑</option>
      <option value="population-desc">Population ↓</option>
      <option value="area-asc">Area ↑</option>
      <option value="area-desc">Area ↓</option>
    </select>
  );
};

export default SortSelect;