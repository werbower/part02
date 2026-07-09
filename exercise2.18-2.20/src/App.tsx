
import { useEffect, useState } from 'react'
import { useApp } from './app-state'
import './App.css'

function App() {


  const load = useApp((state) => state.load)
  const searchF = useApp((state) => state.search)

  const searchResults = useApp((state) => state.searchResults)
  const [searchInput, setSearch] = useState('')

  useEffect(() => load(), [])

  useEffect(() => searchF(searchInput), [searchInput])

  const handleInput = (inputVal: string) => setSearch(inputVal)

  const searchLength = searchResults.length
  const showTooMany = searchLength > 10
  const showList = searchLength > 1 && searchLength < 11
  const showOne = searchLength === 1 && searchResults[0]


  return (
    <>
      <div>
        <label htmlFor='searchInput'>find countries</label>&nbsp;
        <input id='searchInput' value={searchInput} onChange={e => handleInput(e.target.value)} />
      </div>
      <br />

      {showTooMany && <><div>Too many matches, specify another filter</div></>}
      {showList && searchResults.map(country => <div key={country.name.common}>{country.name.common}</div>)}
      {!!showOne && <>
        <h1>{showOne.name.common}</h1>
        <div>Capital {showOne.capital[0]}</div>
        <div>Area {showOne.area}</div>
        <h1>Languages</h1>
        <ul>
        {Object.values(showOne.languages).map(lang => {
          return <li key={lang}> {lang} </li>
        })}
        </ul>
        <br />
        <img src={showOne.flags.png || showOne.flags.svg}></img>

      </>}


    </>
  )
}

export default App
