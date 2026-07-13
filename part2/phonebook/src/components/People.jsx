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

export default People
