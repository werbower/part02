import {  useState, type SubmitEvent } from "react"

type Person = {name: string, phoneNumber: string}

function App() {
const [persons, setPersons] = useState<Person[]>([
    
    { name: 'Arto Hellas', phoneNumber: '040-123456' },
    { name: 'Ada Lovelace', phoneNumber: '39-44-5323523' },
    { name: 'Dan Abramov', phoneNumber: '12-43-234345' },
    { name: 'Mary Poppendieck', phoneNumber: '39-23-6423122' }
  ]) 
  const [newName, setNewName] = useState('')
  const [newPhoneNumber, setNewPhoneNumber] = useState('')
  const [searchTerm, setSearchTerm]=useState('')
  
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

  const filteredPersons = persons.filter(person=> !searchTerm || person.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()))
  

  return (
    <div>
      <h2>Phonebook</h2>
      <div>filter shown with: <input value={searchTerm} onChange={(e)=> setSearchTerm(e.target.value)}/></div>

      <h2>add a new</h2>
      <form onSubmit={(e)=> handleSubmit(e)}>
        <div>name: <input value={newName} onChange={(e)=> setNewName(e.target.value)}/></div>
        <div>phone number: <input value={newPhoneNumber} onChange={(e)=> setNewPhoneNumber(e.target.value)}/></div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {filteredPersons.map(person => (<p key={person.name}>{person.name} {person.phoneNumber}</p>))}
    </div>
  )
}

export default App
