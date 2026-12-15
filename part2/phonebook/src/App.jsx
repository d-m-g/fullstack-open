import { useState, useEffect } from "react"
import Filter from "./components/Filter"
import People from "./components/People"
import PersonForm from "./components/PersonForm"
import Notification from "./components/Notification"
import personService from "./services/persons"

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState("")
  const [newNumber, setNewNumber] = useState("")
  const [newFilter, setNewFilter] = useState("")
  const [message, setMessage] = useState(null)
  const [messageType, setMessageType] = useState("success")

  const hook = () => {
    personService.getAll().then(initialPersons => {
      setPersons(initialPersons)
    })
  }

  useEffect(hook, [])

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(newFilter.toLowerCase()),
  )

  const showMessage = (text, type = "success") => {
    setMessage(text)
    setMessageType(type)
    setTimeout(() => {
      setMessage(null)
    }, 5000)
  }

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

  const handleDelete = person => {
    if (window.confirm(`Delete ${person.name} ?`)) {
      personService.remove(person.id).then(() => {
        setPersons(persons.filter(p => p.id !== person.id))
        showMessage(`Deleted ${person.name}`)
      })
    }
  }

  const addNumber = event => {
    event.preventDefault()
    const personObject = {
      name: newName,
      number: newNumber,
    }
    const existingPerson = persons.find(person => person.name === newName)

    if (!existingPerson) {
      personService
        .create(personObject)
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
          setNewName("")
          setNewNumber("")
          showMessage(`Added ${returnedPerson.name}`)
        })
        .catch(error => {
          showMessage(error.response.data.error, "error")
        })
    } else if (
      window.confirm(
        `${newName} is already added to phonebook, replace the old number with a new one?`,
      )
    ) {
      personService
        .update(existingPerson.id, personObject)
        .then(returnedPerson => {
          setPersons(
            persons.map(person =>
              person.id === existingPerson.id ? returnedPerson : person,
            ),
          )
          setNewName("")
          setNewNumber("")
          showMessage(`Changed the number of ${returnedPerson.name}`)
        })
        .catch(error => {
          if (error.response.status === 404) {
            showMessage(
              `Information of ${newName} has already been removed from server`,
              "error",
            )
            setPersons(
              persons.filter(person => person.id !== existingPerson.id),
            )
          } else {
            showMessage(error.response.data.error, "error")
          }
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} type={messageType} />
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
      <People persons={personsToShow} handleDelete={handleDelete} />
    </div>
  )
}

export default App
