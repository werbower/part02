import type { Person } from "../App";

export default function Persons({filteredPersons}: {filteredPersons: Person[]}) {
    return (<>
        <h2>Numbers</h2>
        {filteredPersons.map(person => (<p key={person.name}>{person.name} {person.phoneNumber}</p>))}
    </>)
}