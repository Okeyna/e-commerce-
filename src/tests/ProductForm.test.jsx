import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ProductForm from '../components/Products/ProductForm'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate
  }
})

// Simple mock of the context
vi.mock('../context/ProductContext', () => ({
  useProductContext: () => ({
    addProduct: vi.fn().mockImplementation(() => Promise.resolve({})),
    loading: false
  })
}))

describe('ProductForm Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders all form fields', () => {
    render(
      <BrowserRouter>
        <ProductForm />
      </BrowserRouter>
    )
    
    // Check that all form fields are present
    expect(screen.getByLabelText(/product name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/brand/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/stock/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
  })

  it('handles input changes correctly', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter>
        <ProductForm />
      </BrowserRouter>
    )
    
    const nameInput = screen.getByLabelText(/product name/i)
    await user.type(nameInput, 'Test Product')
    expect(nameInput).toHaveValue('Test Product')
    
    const priceInput = screen.getByLabelText(/price/i)
    await user.type(priceInput, '99.99')
    expect(priceInput).toHaveValue(99.99)
  })

  it('requires validation for required fields', () => {
    render(
      <BrowserRouter>
        <ProductForm />
      </BrowserRouter>
    )
    
    const nameInput = screen.getByLabelText(/product name/i)
    expect(nameInput).toHaveAttribute('required')
    
    const brandInput = screen.getByLabelText(/brand/i)
    expect(brandInput).toHaveAttribute('required')
  })
})