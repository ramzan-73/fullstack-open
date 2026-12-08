import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { logoutUser } from '../reducers/userReducer'

const Navigation = () => {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.user)

  return (
    <nav className="navbar">
      <Link to="/">blogs</Link>
      <Link to="/users">users</Link>
      {user && (
        <span className="navbar-user">
          <span>{user.name} logged in</span>
          <button
            className="secondary"
            type="button"
            onClick={() => dispatch(logoutUser())}
          >
            logout
          </button>
        </span>
      )}
    </nav>
  )
}

export default Navigation
