import { use } from "react"
import { useState } from "react"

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

  const handleNewName = event => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNewFilter = event => {
    console.log(event.target.value)
    setNewFilter(event.target.value)
  }

  const handleNewNumber = event => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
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
  const personsToShow = persons.filter(person =>
    person.name.includes(newFilter),
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        Filter shown with{" "}
        <input value={newFilter} onChange={handleNewFilter} />
      </div>
      <h2>Add a new</h2>
      <form onSubmit={addNumber}>
        <div>
          name: <input value={newName} onChange={handleNewName} />
        </div>
        <div>
          number: <input value={newNumber} onChange={handleNewNumber} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <People persons={personsToShow} />
    </div>
  )
}

const People = ({ persons }) => {
  return (
    <div>
      {persons.map(person => (
        <Person key={person.name} person={person} />
      ))}
    </div>
  )
}

const Person = ({ person }) => {
  const name = person.name
  const number = person.number

  return (
    <div>
      {name} {number}
    </div>
  )
}

export default App
