import { forwardRef, useImperativeHandle, useState } from 'react'

const Togglable = forwardRef((props, ref) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  useImperativeHandle(ref, () => ({
    toggleVisibility,
  }))

  return (
    <div style={{ marginBottom: '1rem' }}>
      {!visible && (
        <button type="button" onClick={toggleVisibility}>
          {props.buttonLabel}
        </button>
      )}
      {visible && (
        <div className="card">
          {props.children}
          <button
            className="secondary"
            type="button"
            onClick={toggleVisibility}
          >
            cancel
          </button>
        </div>
      )}
    </div>
  )
})

Togglable.displayName = 'Togglable'

export default Togglable
