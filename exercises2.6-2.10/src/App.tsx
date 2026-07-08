import { useEffect, useState, type SubmitEvent } from "react"
import Filter from "./components/filter"
import AddForm from "./components/add-form"
import Persons from "./components/persons"
import axios from "axios"

export type Person = { name: string, number: string }

function App() {
  const [persons, setPersons] = useState<Person[]>([])
  const [newName, setNewName] = useState('')
  const [newPhoneNumber, setNewPhoneNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(()=> {
    axios.get('http://localhost:3001/persons')
    .then(response => {
      setPersons(response.data)
    })
    
  }, [])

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
    setPersons([...persons, { name, number: newPhoneNumber }])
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
