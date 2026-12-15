import { useState, useEffect } from "react"
import axios from "axios"
import Countries from "./components/Countries"
import Country from "./components/Country"

const App = () => {
  const [countries, setCountries] = useState([])
  const [newFilter, setNewFilter] = useState("")
  const [selected, setSelected] = useState(null)

  const hook = () => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then(response => {
        setCountries(response.data)
      })
  }

  useEffect(hook, [])

  const countriesToShow = countries.filter(country =>
    country.name.common.toLowerCase().includes(newFilter.toLowerCase()),
  )

  const handleNewFilter = event => {
    setNewFilter(event.target.value)
    setSelected(null)
  }

  return (
    <div>
      find countries <input value={newFilter} onChange={handleNewFilter} />
      {selected ? (
        <Country country={selected} />
      ) : (
        <Countries countries={countriesToShow} handleShow={setSelected} />
      )}
    </div>
  )
}

export default App
