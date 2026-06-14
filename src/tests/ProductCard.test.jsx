import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import ProductCard from '../components/Products/ProductCard'

describe('ProductCard Component', () => {
  const mockProduct = {
    id: 1,
    name: 'Test Product',
    description: 'Test Description',
    price: 99.99,
    stock: 10,
    brand: 'TestBrand',
    category: 'TestCategory',
    rating: 4.5,
    image_url: 'https://via.placeholder.com/200'
  }

  const mockOnUpdate = vi.fn()
  const mockOnDelete = vi.fn()

  it('renders product information correctly', () => {
    render(
      <ProductCard 
        product={mockProduct} 
        onUpdate={mockOnUpdate} 
        onDelete={mockOnDelete}
      />
    )
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
    
    // Use a more flexible matcher for price (matches "💰 $99.99" or "$99.99")
    expect(screen.getByText(/\$99\.99/)).toBeInTheDocument()
    
    // Use a more flexible matcher for stock (matches "📦 Stock: 10" or "Stock: 10")
    expect(screen.getByText(/Stock:\s*10/)).toBeInTheDocument()
  })

  it('enters edit mode when edit button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <ProductCard 
        product={mockProduct} 
        onUpdate={mockOnUpdate} 
        onDelete={mockOnDelete}
      />
    )
    
    const editButton = screen.getByText('✏️ Edit')
    await user.click(editButton)
    
    // Check that edit form appears (look for input fields)
    const priceInput = screen.getByRole('spinbutton', { name: /Price: \$/ })
    const stockInput = screen.getByRole('spinbutton', { name: /Stock:/ })
    
    expect(priceInput).toBeInTheDocument()
    expect(stockInput).toBeInTheDocument()
  })

  it('calls onUpdate with updated values when save is clicked', async () => {
    const user = userEvent.setup()
    render(
      <ProductCard 
        product={mockProduct} 
        onUpdate={mockOnUpdate} 
        onDelete={mockOnDelete}
      />
    )
    
    const editButton = screen.getByText('✏️ Edit')
    await user.click(editButton)
    
    // Find inputs by their labels
    const priceInput = screen.getByRole('spinbutton', { name: /Price: \$/ })
    const stockInput = screen.getByRole('spinbutton', { name: /Stock:/ })
    
    // Clear and type new values
    await user.clear(priceInput)
    await user.type(priceInput, '149.99')
    
    await user.clear(stockInput)
    await user.type(stockInput, '25')
    
    const saveButton = screen.getByText('Save')
    await user.click(saveButton)
    
    expect(mockOnUpdate).toHaveBeenCalledWith(1, { price: 149.99, stock: 25 })
  })

  it('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <ProductCard 
        product={mockProduct} 
        onUpdate={mockOnUpdate} 
        onDelete={mockOnDelete}
      />
    )
    
    const deleteButton = screen.getByText('🗑️ Delete')
    await user.click(deleteButton)
    
    expect(mockOnDelete).toHaveBeenCalledWith(1)
  })
})