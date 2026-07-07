import { useState, type SubmitEvent } from "react"

type Person = {name: string, phoneNumber: string}

function App() {
const [persons, setPersons] = useState<Person[]>([
    { name: 'Arto Hellas', phoneNumber: '45-48-788888' }
  ]) 
  const [newName, setNewName] = useState('')
  const [newPhoneNumber, setNewPhoneNumber] = useState('')

  const canAddName = (name: string) => !persons.some(person=> person.name === name)

  
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = newName
    if (!canAddName(name)) {
      alert(`${newName} is already added to phonebook`)
      return
    }
    
    setNewPhoneNumber('')
    setNewName('')
    setPersons([...persons, {name, phoneNumber: newPhoneNumber}])
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={(e)=> handleSubmit(e)}>
        <div>name: <input value={newName} onChange={(e)=> setNewName(e.target.value)}/></div>
        <div>phone number: <input value={newPhoneNumber} onChange={(e)=> setNewPhoneNumber(e.target.value)}/></div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map(person => (<p key={person.name}>{person.name} {person.phoneNumber}</p>))}
    </div>
  )
}

export default App
