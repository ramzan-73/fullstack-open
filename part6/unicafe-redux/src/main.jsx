import ReactDOM from 'react-dom/client'
import { legacy_createStore as createStore } from 'redux'
import counterReducer from './reducers/counterReducer'

const store = createStore(counterReducer)

const App = () => {
  const dispatchType = (type) => () => {
    store.dispatch({ type })
  }

  const state = store.getState()

  return (
    <div>
      <button onClick={dispatchType('GOOD')}>good</button>
      <button onClick={dispatchType('OK')}>ok</button>
      <button onClick={dispatchType('BAD')}>bad</button>
      <button onClick={dispatchType('ZERO')}>reset stats</button>
      <div>good {state.good}</div>
      <div>ok {state.ok}</div>
      <div>bad {state.bad}</div>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))

const renderApp = () => {
  root.render(<App />)
}

renderApp()
store.subscribe(renderApp)
