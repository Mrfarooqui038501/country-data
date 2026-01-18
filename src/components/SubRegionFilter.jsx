const SubRegionFilter = ({ subRegion, setSubRegion, subRegions }) => {
  return (
    <select
      value={subRegion}
      onChange={(e) => setSubRegion(e.target.value)}
      className="bg-white dark:bg-[#2b3945] text-[#111517] dark:text-white px-6 py-4 rounded-md shadow w-60"
    >
      <option value="All">Filter by Sub-Region</option>
      {subRegions.map((sr) => (
        <option key={sr} value={sr}>
          {sr}
        </option>
      ))}
    </select>
  );
};

export default SubRegionFilter;
