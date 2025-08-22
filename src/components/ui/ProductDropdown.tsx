'use client'

import { Fragment } from 'react'
import { Menu, Transition } from '@headlessui/react'
import { ChevronDownIcon, CheckIcon } from '@heroicons/react/24/outline'
import { useProduct } from '@/contexts/ProductContext'
import Image from 'next/image'

export function ProductDropdown() {
  const { currentProduct, setCurrentProduct, products } = useProduct()

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="inline-flex w-full justify-center items-center gap-x-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
          <div className="flex items-center space-x-2">
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: currentProduct.primaryColor }}
            >
              {currentProduct.displayName.charAt(0)}
            </div>
            <span className="hidden sm:block">{currentProduct.displayName}</span>
          </div>
          <ChevronDownIcon className="h-4 w-4 text-gray-500" aria-hidden="true" />
        </Menu.Button>
      </div>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute right-0 z-10 mt-2 w-64 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="px-4 py-3 bg-gray-50 rounded-t-md">
            <p className="text-sm font-medium text-gray-900">Select Product</p>
            <p className="text-xs text-gray-500 mt-1">
              Switch between different product themes
            </p>
          </div>
          
          <div className="py-1 max-h-64 overflow-y-auto">
            {products.map((product) => (
              <Menu.Item key={product.id}>
                {({ active }) => (
                  <button
                    onClick={() => setCurrentProduct(product)}
                    className={`${
                      active ? 'bg-gray-100' : ''
                    } group flex w-full items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm"
                          style={{ backgroundColor: product.primaryColor }}
                        >
                          {product.displayName.charAt(0)}
                        </div>
                        <div className="flex flex-col items-start">
                          <span className="font-medium text-gray-900">
                            {product.displayName}
                          </span>
                          <span className="text-xs text-gray-500">
                            {product.name}
                          </span>
                        </div>
                      </div>
                      
                      {currentProduct.id === product.id && (
                        <CheckIcon className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
          
          <div className="px-4 py-2 bg-gray-50 rounded-b-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Current Theme</span>
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: currentProduct.primaryColor }}
                />
                <span className="text-xs text-gray-600">
                  {currentProduct.displayName}
                </span>
              </div>
            </div>
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  )
}
