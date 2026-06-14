import { renderHook, act, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import { useProducts } from '../hooks/useProducts'

vi.mock('axios')

describe('useProducts Hook', () => {
  const mockProducts = [
    { id: 1, name: 'Product 1', price: 99.99 },
    { id: 2, name: 'Product 2', price: 149.99 }
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fetches products on mount', async () => {
    axios.get.mockResolvedValueOnce({ data: mockProducts })
    
    const { result } = renderHook(() => useProducts())
    
    expect(result.current.loading).toBe(true)
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.products).toEqual(mockProducts)
      expect(result.current.error).toBe(null)
    })
  })

  it('handles fetch error', async () => {
    const errorMessage = 'Network Error'
    axios.get.mockRejectedValueOnce(new Error(errorMessage))
    
    const { result } = renderHook(() => useProducts())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBe(errorMessage)
      expect(result.current.products).toEqual([])
    })
  })

  it('adds a new product successfully', async () => {
    axios.get.mockResolvedValueOnce({ data: mockProducts })
    const newProduct = { name: 'New Product', price: 79.99 }
    const createdProduct = { id: 3, ...newProduct }
    axios.post.mockResolvedValueOnce({ data: createdProduct })
    
    const { result } = renderHook(() => useProducts())
    
    await waitFor(() => {
      expect(result.current.products).toEqual(mockProducts)
    })
    
    await act(async () => {
      await result.current.addProduct(newProduct)
    })
    
    expect(result.current.products).toContainEqual(createdProduct)
  })

  it('updates a product successfully', async () => {
    axios.get.mockResolvedValueOnce({ data: mockProducts })
    const updates = { price: 89.99 }
    const updatedProduct = { ...mockProducts[0], ...updates }
    axios.patch.mockResolvedValueOnce({ data: updatedProduct })
    
    const { result } = renderHook(() => useProducts())
    
    await waitFor(() => {
      expect(result.current.products).toEqual(mockProducts)
    })
    
    await act(async () => {
      await result.current.updateProduct(1, updates)
    })
    
    expect(result.current.products[0].price).toBe(89.99)
  })
})