import anecdoteReducer, {
  appendAnecdote,
  setAnecdotes,
  voteAnecdote,
} from './anecdoteReducer'
import filterReducer, { setFilter } from './filterReducer'
import notificationReducer, {
  clearNotification,
  setNotification,
} from './notificationReducer'

describe('redux-anecdotes reducers', () => {
  test('anecdoteReducer sets, appends, and updates votes', () => {
    const initial = [
      { id: '1', content: 'First', votes: 0 },
      { id: '2', content: 'Second', votes: 3 },
    ]

    const afterSet = anecdoteReducer([], setAnecdotes(initial))
    expect(afterSet).toHaveLength(2)

    const afterAppend = anecdoteReducer(
      afterSet,
      appendAnecdote({ id: '3', content: 'Third', votes: 0 })
    )
    expect(afterAppend).toHaveLength(3)

    const afterVote = anecdoteReducer(
      afterAppend,
      voteAnecdote({ id: '1', content: 'First', votes: 1 })
    )
    expect(afterVote.find((a) => a.id === '1').votes).toBe(1)
  })

  test('filterReducer updates filter value', () => {
    expect(filterReducer('', setFilter('redux'))).toBe('redux')
  })

  test('notificationReducer sets and clears notification', () => {
    const set = notificationReducer('', setNotification('Hello'))
    expect(set).toBe('Hello')
    expect(notificationReducer(set, clearNotification())).toBe('')
  })
})
