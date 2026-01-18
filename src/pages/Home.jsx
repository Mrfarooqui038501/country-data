import { useEffect, useState } from "react";
import { fetchCountries } from "../services/countriesAPI";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import RegionFilter from "../components/RegionFilter";
import SubRegionFilter from "../components/SubRegionFilter";
import SortFilter from "../components/SortSelect";

const ITEMS_PER_PAGE = 8;

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const [subRegion, setSubRegion] = useState("All");
  const [subRegions, setSubRegions] = useState([]);
  const [sortBy, setSortBy] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch countries
  useEffect(() => {
    fetchCountries().then(setCountries);
  }, []);




  // Sub-region 
  useEffect(() => {
    if (region === "All") {
      setSubRegions([]);
      setSubRegion("All");
      return;
    }

    const derived = countries
      .filter((c) => c.region === region && c.subregion)
      .map((c) => c.subregion);

    setSubRegions([...new Set(derived)]);
    setSubRegion("All");
  }, [region, countries]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, region, subRegion, sortBy]);

  let filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRegion =
      region === "All" || country.region === region;

    const matchesSubRegion =
      subRegion === "All" || country.subregion === subRegion;

    return matchesSearch && matchesRegion && matchesSubRegion;
  });
  

  // Sorting 
if (sortBy === "population-asc") {
  filteredCountries.sort(
    (a, b) => a.population - b.population
  );
} else if (sortBy === "population-desc") {
  filteredCountries.sort(
    (a, b) => b.population - a.population
  );
} else if (sortBy === "area-asc") {
  filteredCountries.sort(
    (a, b) => (a.area || 0) - (b.area || 0)
  );
} else if (sortBy === "area-desc") {
  filteredCountries.sort(
    (a, b) => (b.area || 0) - (a.area || 0)
  );
}

  const totalPages = Math.ceil(
    filteredCountries.length / ITEMS_PER_PAGE
  );

  const paginatedCountries = filteredCountries.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#202c37] px-4 sm:px-6 lg:px-20 py-12">
      
     
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <SearchBar search={search} setSearch={setSearch} />

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
          <RegionFilter region={region} setRegion={setRegion} />

          {region !== "All" && subRegions.length > 0 && (
            <SubRegionFilter
              subRegion={subRegion}
              setSubRegion={setSubRegion}
              subRegions={subRegions}
            />
          )}

          <SortFilter sortBy={sortBy} setSortBy={setSortBy} />
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
        {paginatedCountries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-6">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-6 py-2 rounded bg-white dark:bg-[#2b3945] shadow text-sm font-semibold disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm font-semibold text-[#111517] dark:text-white">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-6 py-2 rounded bg-white dark:bg-[#2b3945] shadow text-sm font-semibold disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
