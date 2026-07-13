import { useState } from "react"
import Filter from "./components/Filter"
import People from "./components/People"
import PersonForm from "./components/PersonForm"

const App = () => {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "040-123456", id: 1 },
    { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
    { name: "Dan Abramov", number: "12-43-234345", id: 3 },
    { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
  ])
  const [newName, setNewName] = useState("")
  const [newNumber, setNewNumber] = useState("")
  const [newFilter, setNewFilter] = useState("")

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(newFilter.toLowerCase()),
  )

  const handleNewName = event => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNewNumber = event => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const handleNewFilter = event => {
    console.log(event.target.value)
    setNewFilter(event.target.value)
  }

  const addNumber = event => {
    event.preventDefault()
    const personObject = {
      name: newName,
      number: newNumber,
    }
    const nameExists = persons.some(person => person.name === newName)

    if (!nameExists) {
      setPersons(persons.concat(personObject))
      setNewName("")
      setNewNumber("")
    } else {
      alert(`${newName} is already added to phonebook`)
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter newFilter={newFilter} handleNewFilter={handleNewFilter} />
      <h3>Add a new</h3>
      <PersonForm
        addNumber={addNumber}
        newName={newName}
        handleNewName={handleNewName}
        newNumber={newNumber}
        handleNewNumber={handleNewNumber}
      />
      <h3>Numbers</h3>
      <People persons={personsToShow} />
    </div>
  )
}

export default App
