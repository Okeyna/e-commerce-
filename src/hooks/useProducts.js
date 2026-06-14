import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:3001/products'

// Custom hook for product management
export const useProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // GET all products
  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get(API_URL)
      setProducts(response.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // POST new product
  const addProduct = async (product) => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.post(API_URL, {
        ...product,
        id: Date.now(),
        rating: 0
      })
      setProducts(prev => [...prev, response.data])
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // PATCH update product
  const updateProduct = async (id, updates) => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.patch(`${API_URL}/${id}`, updates)
      setProducts(prev => prev.map(p => p.id === id ? response.data : p))
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // DELETE product
  const deleteProduct = async (id) => {
    setLoading(true)
    setError(null)
    try {
      await axios.delete(`${API_URL}/${id}`)
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refetch: fetchProducts
  }
}