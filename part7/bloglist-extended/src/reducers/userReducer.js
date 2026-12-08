import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'
import loginService from '../services/login'

const STORAGE_KEY = 'loggedBlogappUser'

const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: {
    setUser(state, action) {
      return action.payload
    },
    clearUser() {
      return null
    },
  },
})

export const { setUser, clearUser } = userSlice.actions

export const restoreUser = () => (dispatch) => {
  const loggedUserJSON = window.localStorage.getItem(STORAGE_KEY)
  if (loggedUserJSON) {
    const loggedUser = JSON.parse(loggedUserJSON)
    blogService.setToken(loggedUser.token)
    dispatch(setUser(loggedUser))
  }
}

export const loginUser = (credentials) => async (dispatch) => {
  const loggedUser = await loginService.login(credentials)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser))
  blogService.setToken(loggedUser.token)
  dispatch(setUser(loggedUser))
  return loggedUser
}

export const logoutUser = () => (dispatch) => {
  window.localStorage.removeItem(STORAGE_KEY)
  blogService.setToken(null)
  dispatch(clearUser())
}

export default userSlice.reducer
