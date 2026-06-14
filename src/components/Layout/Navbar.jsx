import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/">TechGear Hub Admin</Link>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className={location.pathname === '/products' ? 'active' : ''}>
              Products
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/add-product" className={location.pathname === '/add-product' ? 'active' : ''}>
              Add Product
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar