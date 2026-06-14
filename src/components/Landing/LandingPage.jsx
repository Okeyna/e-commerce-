import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './LandingPage.css'

const LandingPage = () => {
  const [storeInfo, setStoreInfo] = useState(null)
  const [stats, setStats] = useState({ totalProducts: 0, totalValue: 0 })

  useEffect(() => {
    const fetchStoreInfo = async () => {
      try {
        const response = await axios.get('http://localhost:3001/store_info')
        setStoreInfo(response.data[0])
        
        const productsResponse = await axios.get('http://localhost:3001/products')
        const products = productsResponse.data
        const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0)
        setStats({
          totalProducts: products.length,
          totalValue: totalValue.toFixed(2)
        })
      } catch (error) {
        console.error('Error fetching store info:', error)
      }
    }
    fetchStoreInfo()
  }, [])

  return (
    <div className="landing-container">
      {storeInfo && (
        <>
          <div className="hero-section">
            <h1>Welcome to {storeInfo.name}</h1>
            <p className="tagline">{storeInfo.description}</p>
            <div className="contact-info">
              <span>📞 {storeInfo.phone_number}</span>
              <span>📧 {storeInfo.email}</span>
            </div>
          </div>

          <div className="stats-section">
            <div className="stat-card">
              <div className="stat-number">{stats.totalProducts}</div>
              <div className="stat-label">Products</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">${stats.totalValue}</div>
              <div className="stat-label">Inventory Value</div>
            </div>
          </div>

          <div className="features-section">
            <h2>Admin Portal Features</h2>
            <div className="features-grid">
              <div className="feature">
                <div className="feature-icon">📦</div>
                <h3>Product Management</h3>
                <p>Add, edit, and delete products with ease</p>
              </div>
              <div className="feature">
                <div className="feature-icon">🔍</div>
                <h3>Smart Search</h3>
                <p>Dynamically search through your product catalog</p>
              </div>
              <div className="feature">
                <div className="feature-icon">💰</div>
                <h3>Price Control</h3>
                <p>Update product prices in real-time</p>
              </div>
              <div className="feature">
                <div className="feature-icon">📊</div>
                <h3>Inventory Tracking</h3>
                <p>Monitor stock levels and inventory value</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default LandingPage