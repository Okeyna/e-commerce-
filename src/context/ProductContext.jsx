import React, { createContext, useContext } from 'react'
import { useProducts } from '../hooks/useProducts'

const ProductContext = createContext()

export const useProductContext = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProductContext must be used within ProductProvider')
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const productData = useProducts()

  return (
    <ProductContext.Provider value={productData}>
      {children}
    </ProductContext.Provider>
  )
}