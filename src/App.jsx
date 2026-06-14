import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ProductProvider } from './context/ProductContext'
import Layout from './components/Layout/Layout'
import LandingPage from './components/Landing/LandingPage'
import ProductList from './components/Products/ProductList'
import ProductForm from './components/Products/ProductForm'
import './App.css'

function App() {
  return (
    <ProductProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/add-product" element={<ProductForm />} />
        </Routes>
      </Layout>
    </ProductProvider>
  )
}

export default App