import blogReducer, {
  appendBlog,
  removeBlog,
  setBlogs,
  updateBlog,
} from './blogReducer'
import notificationReducer, {
  clearNotification,
  setNotification,
} from './notificationReducer'
import userReducer, { clearUser, setUser } from './userReducer'
import usersReducer, { setUsers } from './usersReducer'

describe('bloglist-extended reducers', () => {
  test('blogReducer handles set, append, update (likes/comments), and remove', () => {
    const initial = [
      { id: '1', title: 'First', likes: 0, comments: [] },
      { id: '2', title: 'Second', likes: 2, comments: [] },
    ]

    const state1 = blogReducer([], setBlogs(initial))
    expect(state1).toHaveLength(2)

    const state2 = blogReducer(
      state1,
      appendBlog({ id: '3', title: 'Third', likes: 1, comments: [] })
    )
    expect(state2).toHaveLength(3)

    const state3 = blogReducer(
      state2,
      updateBlog({
        id: '1',
        title: 'First',
        likes: 1,
        comments: ['Nice article'],
      })
    )
    expect(state3.find((b) => b.id === '1').likes).toBe(1)
    expect(state3.find((b) => b.id === '1').comments).toEqual(['Nice article'])

    const state4 = blogReducer(state3, removeBlog('2'))
    expect(state4).toHaveLength(2)
    expect(state4.some((b) => b.id === '2')).toBe(false)
  })

  test('notificationReducer sets and clears notifications', () => {
    const active = notificationReducer(
      null,
      setNotification({ message: 'Saved', type: 'success' })
    )
    expect(active).toEqual({ message: 'Saved', type: 'success' })
    expect(notificationReducer(active, clearNotification())).toBeNull()
  })

  test('userReducer and usersReducer manage auth and user directory state', () => {
    const logged = userReducer(
      null,
      setUser({ username: 'root', name: 'Root', token: 'abc' })
    )
    expect(logged.username).toBe('root')
    expect(userReducer(logged, clearUser())).toBeNull()

    const list = usersReducer([], setUsers([{ id: 'u1', name: 'Alice', blogs: [] }]))
    expect(list).toHaveLength(1)
  })
})
