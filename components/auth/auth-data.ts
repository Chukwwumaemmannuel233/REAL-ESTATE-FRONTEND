export const countryOptions = [
  {
    code: "NG",
    name: "Nigeria",
    flag: "🇳🇬",
    dialCode: "+234",
    cities: ["Lagos", "Abuja", "Port Harcourt", "Enugu", "Ibadan"],
  },
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    dialCode: "+1",
    cities: ["Miami", "Los Angeles", "New York", "Houston", "Atlanta"],
  },
  {
    code: "GB",
    name: "United Kingdom",
    flag: "🇬🇧",
    dialCode: "+44",
    cities: ["London", "Manchester", "Birmingham", "Leeds", "Bristol"],
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    dialCode: "+971",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman"],
  },
  {
    code: "ZA",
    name: "South Africa",
    flag: "🇿🇦",
    dialCode: "+27",
    cities: ["Cape Town", "Johannesburg", "Durban", "Pretoria"],
  },
  {
    code: "CA",
    name: "Canada",
    flag: "🇨🇦",
    dialCode: "+1",
    cities: ["Toronto", "Vancouver", "Montreal", "Calgary"],
  },
] as const;

export type CountryOption = {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
};

export function getCountryByCode(code: string) {
  return countryOptions.find((country) => country.code === code);
}

export async function fetchCountryOptions() {
  const response = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,idd,cca2"
  );

  if (!response.ok) {
    throw new Error("Country API request failed");
  }

  const data = (await response.json()) as Array<{
    cca2?: string;
    name?: { common?: string };
    flags?: { png?: string; svg?: string; alt?: string };
    flag?: string;
    idd?: { root?: string; suffixes?: string[] };
  }>;

  return data
    .map<CountryOption | null>((country) => {
      const name = country.name?.common;
      const code = country.cca2;
      const root = country.idd?.root;
      const suffix = country.idd?.suffixes?.[0];

      if (!name || !code || !root) {
        return null;
      }

      return {
        code,
        name,
        flag: country.flag || code,
        dialCode: `${root}${suffix ?? ""}`,
      };
    })
    .filter((country): country is CountryOption => Boolean(country))
    .sort((a, b) => a.name.localeCompare(b.name));
}
