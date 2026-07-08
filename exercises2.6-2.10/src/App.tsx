import { useState, type SubmitEvent } from "react"
import Filter from "./components/filter"
import AddForm from "./components/add-form"
import Persons from "./components/persons"

export type Person = { name: string, phoneNumber: string }

function App() {
  const [persons, setPersons] = useState<Person[]>([

    { name: 'Arto Hellas', phoneNumber: '040-123456' },
    { name: 'Ada Lovelace', phoneNumber: '39-44-5323523' },
    { name: 'Dan Abramov', phoneNumber: '12-43-234345' },
    { name: 'Mary Poppendieck', phoneNumber: '39-23-6423122' }
  ])
  const [newName, setNewName] = useState('')
  const [newPhoneNumber, setNewPhoneNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const canAddName = (name: string) => !persons.some(person => person.name === name)

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = newName
    if (!canAddName(name)) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    setNewPhoneNumber('')
    setNewName('')
    setPersons([...persons, { name, phoneNumber: newPhoneNumber }])
  }

  const filteredPersons = persons.filter(person => !searchTerm ||
    person.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()))


  return (
    <div>
      <Filter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <AddForm handleSubmit={handleSubmit} newName={newName} setNewName={setNewName} newPhoneNumber={newPhoneNumber}
        setNewPhoneNumber={setNewPhoneNumber} />

      <Persons filteredPersons={filteredPersons} />
    </div>
  )
}

export default App
