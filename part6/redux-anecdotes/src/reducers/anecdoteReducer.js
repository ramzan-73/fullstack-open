import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    voteAnecdote(state, action) {
      const updated = action.payload
      return state.map((a) => (a.id !== updated.id ? a : updated))
    },
    appendAnecdote(state, action) {
      state.push(action.payload)
    },
    setAnecdotes(state, action) {
      return action.payload
    },
  },
})

export const { voteAnecdote, appendAnecdote, setAnecdotes } =
  anecdoteSlice.actions

export const initializeAnecdotes = () => async (dispatch) => {
  const anecdotes = await anecdoteService.getAll()
  dispatch(setAnecdotes(anecdotes))
}

export const createAnecdote = (content) => async (dispatch) => {
  const created = await anecdoteService.createNew(content)
  dispatch(appendAnecdote(created))
}

export const voteForAnecdote = (anecdote) => async (dispatch) => {
  const updated = await anecdoteService.updateVotes(anecdote)
  dispatch(voteAnecdote(updated))
}

export default anecdoteSlice.reducer
