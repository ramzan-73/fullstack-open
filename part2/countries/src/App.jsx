import { useEffect, useState } from 'react'
import axios from 'axios'

const apiKey = import.meta.env.VITE_SOME_KEY

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null)
  const [weatherError, setWeatherError] = useState(null)
  const capital = country.capital?.[0]

  useEffect(() => {
    if (!capital || !apiKey) return

    let cancelled = false
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          capital
        )}&units=metric&appid=${apiKey}`
      )
      .then((res) => {
        if (!cancelled) {
          setWeather(res.data)
          setWeatherError(null)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setWeather(null)
          setWeatherError('Could not fetch weather data')
        }
      })

    return () => {
      cancelled = true
    }
  }, [capital])

  const languages = country.languages ? Object.values(country.languages) : []

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>capital {capital || 'N/A'}</div>
      <div>area {country.area}</div>

      <h3>languages:</h3>
      <ul>
        {languages.map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        width="160"
      />

      {capital && (
        <div>
          <h2>Weather in {capital}</h2>
          {!apiKey && (
            <p>Set VITE_SOME_KEY in .env to display live weather data.</p>
          )}
          {weatherError && <p>{weatherError}</p>}
          {weather && (
            <div>
              <div>temperature {weather.main.temp} Celcius</div>
              {weather.weather?.[0]?.icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                />
              )}
              <div>wind {weather.wind.speed} m/s</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((res) => setCountries(res.data))
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelected(null)
  }

  const matches = query.trim()
    ? countries.filter((country) =>
        country.name.common.toLowerCase().includes(query.trim().toLowerCase())
      )
    : []

  const countryToShow =
    selected || (matches.length === 1 ? matches[0] : null)

  return (
    <div>
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
      </div>

      {countryToShow ? (
        <CountryDetail country={countryToShow} />
      ) : matches.length > 10 ? (
        <div>Too many matches, specify another filter</div>
      ) : (
        <div>
          {matches.map((country) => (
            <div key={country.cca3}>
              {country.name.common}{' '}
              <button onClick={() => setSelected(country)}>show</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
