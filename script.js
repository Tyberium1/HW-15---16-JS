import debounce from 'lodash.debounce';
import Notiflix from 'notiflix';

import fetchCountries from './fetchCountries.js';
import {
  createCountryList,
  createCountryCard,
} from './render-functions.js';

const input = document.querySelector('#search-box');
const countryList = document.querySelector('.country-list');
const countryInfo = document.querySelector('.country-info');

input.addEventListener('input', debounce(onSearch, 500));

async function onSearch(event) {
  const query = event.target.value.trim();

  countryList.innerHTML = '';
  countryInfo.innerHTML = '';

  if (!query) {
    return;
  }

  try {
    const countries = await fetchCountries(query);

    if (countries.length > 10) {
      Notiflix.Notify.info(
        'Too many matches found. Please enter a more specific name.'
      );
      return;
    }

    if (countries.length >= 2 && countries.length <= 10) {
      countryList.innerHTML = createCountryList(countries);
      return;
    }

    if (countries.length === 1) {
      countryInfo.innerHTML = createCountryCard(countries[0]);
    }
  } catch (error) {
    Notiflix.Notify.failure('Oops, there is no country with that name');
  }
}