import { useState, type SubmitEvent } from "react"

type Person = {name: string}

function App() {
const [persons, setPersons] = useState<Person[]>([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')
  
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = newName
    
    setPersons([...persons, {name}])
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={(e)=> handleSubmit(e)}>
        <div>
          name: <input value={newName} onChange={(e)=> setNewName(e.target.value)}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map(person => (<p key={person.name}>{person.name}</p>))}
    </div>
  )
}

export default App
