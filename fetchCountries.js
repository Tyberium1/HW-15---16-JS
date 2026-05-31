import axios from 'axios';

const BASE_URL = 'https://restcountries.com/v3.1/name/';

export default async function fetchCountries(searchQuery) {
  const response = await axios.get(
    `${BASE_URL}${searchQuery}?fields=name,capital,population,languages,flags`
  );

  return response.data;
}