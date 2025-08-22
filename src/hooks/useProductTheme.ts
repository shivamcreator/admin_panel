'use client'

import { useProduct } from '@/contexts/ProductContext'

export const useProductTheme = () => {
  const { currentProduct } = useProduct()
  
  const getButtonStyle = (variant: 'primary' | 'secondary' = 'primary') => {
    return {
      backgroundColor: variant === 'primary' ? currentProduct.primaryColor : currentProduct.secondaryColor,
      borderColor: variant === 'primary' ? currentProduct.primaryColor : currentProduct.secondaryColor,
      color: 'white'
    }
  }
  
  const getBadgeStyle = () => {
    return {
      backgroundColor: currentProduct.accentColor,
      color: currentProduct.textColor,
      borderColor: currentProduct.primaryColor
    }
  }
  
  const getCardAccentStyle = () => {
    return {
      borderLeftColor: currentProduct.primaryColor,
      borderLeftWidth: '4px'
    }
  }
  
  const getTextStyle = () => {
    return {
      color: currentProduct.primaryColor
    }
  }
  
  return {
    currentProduct,
    getButtonStyle,
    getBadgeStyle,
    getCardAccentStyle,
    getTextStyle,
    colors: {
      primary: currentProduct.primaryColor,
      secondary: currentProduct.secondaryColor,
      accent: currentProduct.accentColor,
      background: currentProduct.backgroundColor,
      text: currentProduct.textColor
    }
  }
}
