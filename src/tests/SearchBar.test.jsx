import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import SearchBar from '../components/Search/SearchBar'

describe('SearchBar Component', () => {
  it('renders search input with correct value', () => {
    const mockOnSearch = vi.fn()
    render(<SearchBar searchTerm="test" onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText(/search by name/i)
    expect(input).toHaveValue('test')
  })

  it('calls onSearch when typing', async () => {
    const user = userEvent.setup()
    const mockOnSearch = vi.fn()
    render(<SearchBar searchTerm="" onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText(/search by name/i)
    await user.type(input, 'headphones')
    
    expect(mockOnSearch).toHaveBeenCalledTimes('headphones'.length)
  })

  it('shows clear button when search term exists', () => {
    const mockOnSearch = vi.fn()
    render(<SearchBar searchTerm="test" onSearch={mockOnSearch} />)
    
    const clearButton = screen.getByLabelText('Clear search')
    expect(clearButton).toBeInTheDocument()
  })

  it('clears search when clear button is clicked', async () => {
    const user = userEvent.setup()
    const mockOnSearch = vi.fn()
    render(<SearchBar searchTerm="test" onSearch={mockOnSearch} />)
    
    const clearButton = screen.getByLabelText('Clear search')
    await user.click(clearButton)
    
    expect(mockOnSearch).toHaveBeenCalledWith('')
  })
})