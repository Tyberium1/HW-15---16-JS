export function createCountryList(countries) {
  return countries
    .map(
      country => `
      <li>
        <img
          src="${country.flags.svg}"
          alt="Flag of ${country.name.official}"
          width="30"
        />
        ${country.name.official}
      </li>
    `
    )
    .join('');
}

export function createCountryCard(country) {
  const languages = Object.values(country.languages)
    .map(lang => `<li>${lang}</li>`)
    .join('');

  return `
    <div class="country-card">
      <div class="country-title">
        <img
          src="${country.flags.svg}"
          alt="Flag of ${country.name.official}"
          width="60"
        />
        <h2>${country.name.official}</h2>
      </div>

      <p><b>Capital:</b> ${country.capital?.[0] || 'No capital'}</p>
      <p><b>Population:</b> ${country.population}</p>

      <p><b>Languages:</b></p>
      <ul>
        ${languages}
      </ul>
    </div>
  `;
}