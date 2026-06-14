# 🛍️ TechGear Hub - E-commerce Admin Portal

A powerful and responsive administrator portal for managing an e-commerce website, built with React, Vite, and JSON Server.

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Component Hierarchy](#component-hierarchy)
- [State Management](#state-management)
- [Testing](#testing)
- [Responsive Design](#responsive-design)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)
- [License](#license)

## 🎯 Overview

TechGear Hub Admin Portal is a comprehensive management solution for e-commerce administrators. It provides full CRUD (Create, Read, Update, Delete) functionality for product management, real-time search capabilities, and an intuitive user interface for managing inventory, pricing, and product information.

### Key Capabilities
- **Product Management**: Add, edit, and delete products seamlessly
- **Dynamic Search**: Real-time filtering across multiple product attributes
- **Inventory Control**: Update stock levels and pricing instantly
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## ✨ Features

### Core Features
- ✅ **Landing Page** - Store overview with key metrics and statistics
- ✅ **Product Listing** - Grid view of all products with detailed information
- ✅ **Add Product Form** - Create new products with validation
- ✅ **Edit Product** - Inline editing for price and stock levels
- ✅ **Delete Product** - Remove products with one click
- ✅ **Search Functionality** - Real-time search across name, brand, category, and description
- ✅ **Responsive Design** - Mobile-first approach with breakpoints at 768px and 480px

### Technical Features
- ✅ **RESTful API** - Full CRUD operations via JSON Server
- ✅ **Custom Hooks** - Reusable logic for data fetching
- ✅ **Context API** - Global state management
- ✅ **React Router** - Client-side routing with navigation
- ✅ **Error Handling** - Graceful error states and loading indicators
- ✅ **Form Validation** - HTML5 validation with custom error handling
- ✅ **Unit Testing** - Comprehensive test suite with Vitest
- ✅ **Proxy Configuration** - Seamless API integration during development

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework |
| **Vite** | Build Tool & Dev Server |
| **React Router DOM v6** | Client-side Routing |
| **Axios** | HTTP Client |
| **JSON Server** | Mock Backend API |
| **Vitest** | Testing Framework |
| **React Testing Library** | Component Testing |
| **CSS3** | Styling (No external libraries) |

## 📦 Installation

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** (v6 or higher) or **yarn**

### Step-by-Step Setup

1. **Clone the repository**
```bash
git clone repo-url
cd admin-portal
```
2. **Install dependencies**
```bash
npm install
```
3. **Start the development server**
```bash
# Terminal 1 - Start JSON Server (Backend)
npm run server

# Terminal 2 - Start React App (Frontend)
npm run dev
```
