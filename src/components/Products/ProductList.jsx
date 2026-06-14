import React, { useState, useMemo } from 'react'
import { useProductContext } from '../../context/ProductContext'
import ProductCard from './ProductCard'
import SearchBar from '../Search/SearchBar'
import LoadingSpinner from '../Common/LoadingSpinner'
import ErrorMessage from '../Common/ErrorMessage'
import './ProductList.css'

const ProductList = () => {
  const { products, loading, error, updateProduct, deleteProduct } = useProductContext()
  const [searchTerm, setSearchTerm] = useState('')

  // Dynamic search functionality
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return products
    
    const term = searchTerm.toLowerCase()
    return products.filter(product => 
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    )
  }, [products, searchTerm])

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} />

  return (
    <div className="products-container">
      <div className="products-header">
        <h1>Product Management</h1>
        <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
        <div className="product-stats">
          <span>Total Products: {products.length}</span>
          <span>Showing: {filteredProducts.length}</span>
        </div>
      </div>
      
      {filteredProducts.length === 0 ? (
        <div className="no-results">
          <p>No products found matching "{searchTerm}"</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onUpdate={updateProduct}
              onDelete={deleteProduct}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList