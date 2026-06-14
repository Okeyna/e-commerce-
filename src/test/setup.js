import '@testing-library/jest-dom'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Increase timeout for async operations
beforeAll(() => {
  // Silence act() warnings by wrapping in act where needed
  const originalError = console.error
  console.error = (...args) => {
    if (args[0]?.includes?.('not wrapped in act')) {
      return
    }
    originalError.call(console, ...args)
  }
})

afterEach(() => {
  cleanup()
})