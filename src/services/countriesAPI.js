export const fetchCountries = async () => {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,region,subregion,population,area,capital,cca3"
  );

  if (!res.ok) throw new Error("Failed to fetch countries");
  return res.json();
};



export const getCountryByCode = async (code) => {
  if (!code) return null;

  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${code}?fields=name,flags,region,subregion,population,capital,tld,currencies,languages,borders,cca3`
  );

  if (!res.ok) throw new Error("Failed to fetch country");

  const data = await res.json();

  
  return Array.isArray(data) ? data[0] : data;
};



