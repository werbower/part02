
import { useEffect, useState } from 'react'
import { useApp } from './app-state'
import './App.css'

function App() {


  const load = useApp((state) => state.load)
  const searchF = useApp((state) => state.search)
  const searchResults = useApp((state) => state.searchResults)
  const view = useApp(state => state.view)
  const setView = useApp(state => state.setView)
  const weather = useApp(state => state.weather)
  const loadWeather = useApp(state => state.loadWeather)

  const [searchInput, setSearch] = useState('')

  useEffect(() => load(), [])
  useEffect(() => searchF(searchInput), [searchInput])
  useEffect(() => loadWeather(view), [view])

  const handleInput = (inputVal: string) => setSearch(inputVal)

  const searchLength = searchResults.length
  const showTooMany = searchLength > 10
  const showList = searchLength > 1 && searchLength < 11



  return (
    <>
      <div>
        <label htmlFor='searchInput'>find countries</label>&nbsp;
        <input id='searchInput' value={searchInput} onChange={e => handleInput(e.target.value)} />
      </div>
      <br />

      {showTooMany && <><div>Too many matches, specify another filter</div></>}
      {showList && searchResults.map(country => <div key={country.name.common}>
        {country.name.common} &nbsp;<button onClick={() => setView(country)}>Show</button></div>)}
      {!!view && <>
        <h1>{view.name.common}</h1>
        <div>Capital {view.capital?.[0]}</div>
        <div>Area {view.area}</div>
        <h1>Languages</h1>
        <ul>
          {Object.values(view.languages).map(lang => {
            return <li key={lang}> {lang} </li>
          })}
        </ul>
        <br />
        <img src={view.flags.png || view.flags.svg}></img>
      </>}
      {!!view && !!weather && <>
        <h1>Weather in {view.capital?.[0]}</h1>
        <div>Temperature {weather.main.temp} Celsius</div>
        <img src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}></img>

        <div>Wind {weather.wind.speed} m/s</div>
      </>}
    </>
  )
}

export default App