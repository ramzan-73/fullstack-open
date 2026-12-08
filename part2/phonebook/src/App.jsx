import { useEffect, useState } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Notification from './components/Notification'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    personService.getAll().then((initialPersons) => {
      setPersons(initialPersons)
    })
  }, [])

  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const addPerson = (event) => {
    event.preventDefault()
    const trimmedName = newName.trim()
    const trimmedNumber = newNumber.trim()
    if (!trimmedName || !trimmedNumber) {
      notify('Name and number are required', 'error')
      return
    }

    const existing = persons.find(
      (person) => person.name.toLowerCase() === trimmedName.toLowerCase()
    )

    if (existing) {
      const confirmed = window.confirm(
        `${existing.name} is already added to phonebook, replace the old number with a new one?`
      )
      if (!confirmed) return

      const updatedPerson = { ...existing, number: trimmedNumber }
      personService
        .update(existing.id, updatedPerson)
        .then((returnedPerson) => {
          setPersons(
            persons.map((p) => (p.id !== existing.id ? p : returnedPerson))
          )
          setNewName('')
          setNewNumber('')
          notify(`Updated ${returnedPerson.name}'s number`)
        })
        .catch((error) => {
          const message =
            error.response?.data?.error ||
            `Information of ${existing.name} has already been removed from server`
          notify(message, 'error')
          if (error.response?.status === 404) {
            setPersons(persons.filter((p) => p.id !== existing.id))
          }
        })
      return
    }

    personService
      .create({ name: trimmedName, number: trimmedNumber })
      .then((returnedPerson) => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        notify(`Added ${returnedPerson.name}`)
      })
      .catch((error) => {
        notify(
          error.response?.data?.error || 'Failed to add person to phonebook',
          'error'
        )
      })
  }

  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name} ?`)) return

    personService
      .remove(person.id)
      .then(() => {
        setPersons(persons.filter((p) => p.id !== person.id))
        notify(`Deleted ${person.name}`)
      })
      .catch(() => {
        notify(
          `Information of ${person.name} has already been removed from server`,
          'error'
        )
        setPersons(persons.filter((p) => p.id !== person.id))
      })
  }

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification notification={notification} />
      <Filter value={filter} onChange={(e) => setFilter(e.target.value)} />

      <h3>Add a new</h3>
      <PersonForm
        onSubmit={addPerson}
        name={newName}
        onNameChange={(e) => setNewName(e.target.value)}
        number={newNumber}
        onNumberChange={(e) => setNewNumber(e.target.value)}
      />

      <h3>Numbers</h3>
      <Persons persons={personsToShow} onDelete={deletePerson} />
    </div>
  )
}

export default App
