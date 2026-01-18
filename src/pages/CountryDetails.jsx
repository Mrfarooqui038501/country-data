import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCountryByCode } from "../services/countriesAPI";

const CountryDetails = () => {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [borders, setBorders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountryData = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getCountryByCode(code);

        if (!data) {
          setError("Country not found");
          return;
        }

        setCountry(data);

        if (!data.borders || data.borders.length === 0) {
          setBorders([]);
          return;
        }

        const borderCountries = await Promise.all(
          data.borders.map((borderCode) =>
            getCountryByCode(borderCode).catch(() => null)
          )
        );

        setBorders(borderCountries.filter(Boolean));
      } catch (err) {
        setError(err.message || "Failed to load country data");
      } finally {
        setLoading(false);
      }
    };

    fetchCountryData();
  }, [code]);

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-very-light-gray px-6 py-10 md:px-16 lg:px-24">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-12 flex items-center gap-2 rounded-md 
             bg-white dark:bg-[#2b3945] 
             text-[#111517] dark:text-white
             px-6 py-2 shadow"
      >
        ← Back
      </button>

      {/* Layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
        {/* Flag */}
        <img
          src={country.flags.svg}
          alt={country.name.common}
          className="w-full max-w-md md:max-w-lg lg:max-w-xl"
        />

        {/* Details */}
        <div>
          <h1 className="mb-6 text-2xl font-extrabold md:text-3xl">
            {country.name.common}
          </h1>

          {/* Info Grid */}
          <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2 md:gap-x-12">
            <p><b>Native Name:</b> {Object.values(country.name.nativeName || {})[0]?.common || "N/A"}</p>
            <p><b>Population:</b> {country.population.toLocaleString()}</p>
            <p><b>Region:</b> {country.region}</p>
            <p><b>Sub Region:</b> {country.subregion}</p>
            <p><b>Capital:</b> {country.capital?.[0] || "N/A"}</p>
            <p><b>Top Level Domain:</b> {country.tld?.[0] || "N/A"}</p>
            <p><b>Currencies:</b> {Object.values(country.currencies || {}).map(c => c.name).join(", ")}</p>
            <p><b>Languages:</b> {Object.values(country.languages || {}).join(", ")}</p>
          </div>

          {/* Borders */}
          <div className="mt-10 flex flex-wrap items-start gap-3">
            <span className="mr-2 font-semibold">Border Countries:</span>

            {borders.length === 0 ? (
              <span>None</span>
            ) : (
              borders.map((border) => (
                <button
                  key={border.cca3}
                  onClick={() => navigate(`/country/${border.cca3}`)}
                   className="rounded 
             bg-white dark:bg-[#2b3945] 
             text-[#111517] dark:text-white
             px-4 py-1 text-sm shadow"
                >
                  {border.name.common}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
