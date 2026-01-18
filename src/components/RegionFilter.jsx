const RegionFilter = ({ region, setRegion }) => {
  return (
    <select
      value={region}
      onChange={(e) => setRegion(e.target.value)}
      className="
  bg-white dark:bg-[#2b3945]
  text-[#111517] dark:text-white
  px-6 py-4 rounded-md shadow w-52
  focus:outline-none
"
    >
      <option value="All">Filter by Region</option>
      <option>Africa</option>
      <option>Americas</option>
      <option>Asia</option>
      <option>Europe</option>
      <option>Oceania</option>
    </select>
  );
};

export default RegionFilter;
