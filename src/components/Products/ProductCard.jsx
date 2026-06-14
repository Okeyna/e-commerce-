import React, { useState } from 'react'
import './ProductCard.css'

const ProductCard = ({ product, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editedPrice, setEditedPrice] = useState(product.price)
  const [editedStock, setEditedStock] = useState(product.stock)

  const handlePriceUpdate = async () => {
    await onUpdate(product.id, { price: editedPrice, stock: editedStock })
    setIsEditing(false)
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image_url} alt={product.name} />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-details">
          <span className="brand">🏷️ {product.brand}</span>
          <span className="category">📁 {product.category}</span>
          <span className="rating">⭐ {product.rating}/5</span>
        </div>
        
        {isEditing ? (
          <div className="edit-form">
            <div className="edit-field">
              <label htmlFor={`price-${product.id}`}>Price: $</label>
              <input
                id={`price-${product.id}`}
                type="number"
                step="0.01"
                value={editedPrice}
                onChange={(e) => setEditedPrice(parseFloat(e.target.value))}
              />
            </div>
            <div className="edit-field">
              <label htmlFor={`stock-${product.id}`}>Stock:</label>
              <input
                id={`stock-${product.id}`}
                type="number"
                value={editedStock}
                onChange={(e) => setEditedStock(parseInt(e.target.value))}
              />
            </div>
            <div className="edit-actions">
              <button className="save-btn" onClick={handlePriceUpdate}>Save</button>
              <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <div className="product-footer">
            <div className="price-stock">
              <span className="price">💰 ${product.price.toFixed(2)}</span>
              <span className="stock">📦 Stock: {product.stock}</span>
            </div>
            <div className="card-actions">
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                ✏️ Edit
              </button>
              <button className="delete-btn" onClick={() => onDelete(product.id)}>
                🗑️ Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductCard