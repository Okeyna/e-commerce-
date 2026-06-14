import React from 'react'

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div style={{
      background: '#f8d7da',
      color: '#721c24',
      padding: '1rem',
      borderRadius: '8px',
      margin: '1rem 0',
      textAlign: 'center'
    }}>
      <p style={{ marginBottom: '0.5rem' }}>⚠️ Error: {message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            background: '#dc3545',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      )}
    </div>
  )
}

export default ErrorMessage