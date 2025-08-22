'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface Product {
  id: string
  name: string
  displayName: string
  logo: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  domain?: string
}

export const products: Product[] = [
  {
    id: 'junglee-rummy',
    name: 'JungleeRummy',
    displayName: 'Junglee Rummy',
    logo: '/logos/junglee-rummy.svg',
    primaryColor: '#E53E3E',
    secondaryColor: '#C53030',
    accentColor: '#FED7D7',
    backgroundColor: '#FFF5F5',
    textColor: '#742A2A',
  },
  {
    id: 'rummy-com',
    name: 'rummy.com',
    displayName: 'Rummy.com',
    logo: '/logos/rummy-com.svg',
    primaryColor: '#38A169',
    secondaryColor: '#2F855A',
    accentColor: '#C6F6D5',
    backgroundColor: '#F0FFF4',
    textColor: '#22543D',
  },
  {
    id: 'pokerstars',
    name: 'pokerstars',
    displayName: 'PokerStars',
    logo: '/logos/pokerstars.svg',
    primaryColor: '#1A202C',
    secondaryColor: '#2D3748',
    accentColor: '#E2E8F0',
    backgroundColor: '#F7FAFC',
    textColor: '#1A202C',
  },
  {
    id: 'rummy-millionaire',
    name: 'rummymillionaire',
    displayName: 'Rummy Millionaire',
    logo: '/logos/rummy-millionaire.svg',
    primaryColor: '#D69E2E',
    secondaryColor: '#B7791F',
    accentColor: '#FEFCBF',
    backgroundColor: '#FFFFF0',
    textColor: '#744210',
  },
  {
    id: 'junglee-poker',
    name: 'jungleepoker',
    displayName: 'Junglee Poker',
    logo: '/logos/junglee-poker.svg',
    primaryColor: '#805AD5',
    secondaryColor: '#6B46C1',
    accentColor: '#E9D8FD',
    backgroundColor: '#FAF5FF',
    textColor: '#553C9A',
  },
  {
    id: 'howzat',
    name: 'howzat',
    displayName: 'Howzat',
    logo: '/logos/howzat.svg',
    primaryColor: '#3182CE',
    secondaryColor: '#2C5282',
    accentColor: '#BEE3F8',
    backgroundColor: '#EBF8FF',
    textColor: '#2A4365',
  },
  {
    id: 'junglee-ludo',
    name: 'junglee ludo',
    displayName: 'Junglee Ludo',
    logo: '/logos/junglee-ludo.svg',
    primaryColor: '#DD6B20',
    secondaryColor: '#C05621',
    accentColor: '#FEEBC8',
    backgroundColor: '#FFFAF0',
    textColor: '#9C4221',
  },
]

interface ProductContextType {
  currentProduct: Product
  setCurrentProduct: (product: Product) => void
  products: Product[]
}

const ProductContext = createContext<ProductContextType | undefined>(undefined)

export const useProduct = () => {
  const context = useContext(ProductContext)
  if (context === undefined) {
    throw new Error('useProduct must be used within a ProductProvider')
  }
  return context
}

interface ProductProviderProps {
  children: React.ReactNode
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [currentProduct, setCurrentProduct] = useState<Product>(products[0])

  // Load saved product from localStorage on mount
  useEffect(() => {
    const savedProductId = localStorage.getItem('selectedProduct')
    if (savedProductId) {
      const savedProduct = products.find(p => p.id === savedProductId)
      if (savedProduct) {
        setCurrentProduct(savedProduct)
      }
    }
  }, [])

  // Save to localStorage when product changes
  useEffect(() => {
    localStorage.setItem('selectedProduct', currentProduct.id)
    // Apply CSS variables to document root for dynamic theming
    applyTheme(currentProduct)
  }, [currentProduct])

  const applyTheme = (product: Product) => {
    const root = document.documentElement
    root.style.setProperty('--product-primary', product.primaryColor)
    root.style.setProperty('--product-secondary', product.secondaryColor)
    root.style.setProperty('--product-accent', product.accentColor)
    root.style.setProperty('--product-background', product.backgroundColor)
    root.style.setProperty('--product-text', product.textColor)
  }

  const contextValue: ProductContextType = {
    currentProduct,
    setCurrentProduct,
    products,
  }

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  )
}
