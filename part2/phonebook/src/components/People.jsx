const People = ({ persons, handleDelete }) => {
  return (
    <div>
      {persons.map(person => (
        <Person
          key={person.id}
          person={person}
          handleDelete={() => handleDelete(person)}
        />
      ))}
    </div>
  )
}

const Person = ({ person, handleDelete }) => {
  const name = person.name
  const number = person.number

  return (
    <div>
      {name} {number} <button onClick={handleDelete}>delete</button>
    </div>
  )
}

export default People
