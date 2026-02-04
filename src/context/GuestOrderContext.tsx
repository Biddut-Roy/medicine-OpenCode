'use client'

import React, { createContext, useContext } from 'react'
import { Order, Tracking, CartItem, Address } from '@/types'

interface GuestOrderContextType {
  createGuestOrder: (orderData: GuestOrderData) => Promise<{ order: Order; trackingNumber: string }>
  getGuestOrderByTracking: (trackingNumber: string) => Promise<Order | null>
  updateTrackingStatus: (trackingNumber: string, status: Tracking['status']) => Promise<void>
  getAllGuestOrders: () => Promise<Order[]>
}

interface GuestOrderData {
  items: CartItem[]
  totalAmount: number
  shippingAddress: Address
  guestWhatsApp: string
}

const GuestOrderContext = createContext<GuestOrderContextType | undefined>(undefined)

export function GuestOrderProvider({ children }: { children: React.ReactNode }) {
  const generateTrackingNumber = () => {
    return 'TRK' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5).toUpperCase()
  }

  const createGuestOrder = async (orderData: GuestOrderData): Promise<{ order: Order; trackingNumber: string }> => {
    const trackingNumber = generateTrackingNumber()
    
    const tracking: Tracking = {
      id: Date.now().toString(),
      trackingNumber,
      status: 'processing',
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const order: Order = {
      id: Date.now().toString(),
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      status: 'pending',
      shippingAddress: orderData.shippingAddress,
      paymentMethod: 'Guest Checkout',
      createdAt: new Date(),
      isGuestOrder: true,
      guestWhatsApp: orderData.guestWhatsApp,
      tracking
    }

    // Save to localStorage
    const existingOrders = JSON.parse(localStorage.getItem('guestOrders') || '[]')
    existingOrders.push(order)
    localStorage.setItem('guestOrders', JSON.stringify(existingOrders))

    return { order, trackingNumber }
  }

  const getGuestOrderByTracking = async (trackingNumber: string): Promise<Order | null> => {
    const orders = JSON.parse(localStorage.getItem('guestOrders') || '[]')
    return orders.find((order: Order) => order.tracking?.trackingNumber === trackingNumber) || null
  }

  const updateTrackingStatus = async (trackingNumber: string, status: Tracking['status']) => {
    const orders = JSON.parse(localStorage.getItem('guestOrders') || '[]')
    const orderIndex = orders.findIndex((order: Order) => order.tracking?.trackingNumber === trackingNumber)
    
    if (orderIndex !== -1) {
      orders[orderIndex].tracking = {
        ...orders[orderIndex].tracking,
        status,
        updatedAt: new Date()
      }
      localStorage.setItem('guestOrders', JSON.stringify(orders))
    }
  }

  const getAllGuestOrders = async (): Promise<Order[]> => {
    return JSON.parse(localStorage.getItem('guestOrders') || '[]')
  }

  const value: GuestOrderContextType = {
    createGuestOrder,
    getGuestOrderByTracking,
    updateTrackingStatus,
    getAllGuestOrders
  }

  return (
    <GuestOrderContext.Provider value={value}>
      {children}
    </GuestOrderContext.Provider>
  )
}

export function useGuestOrder() {
  const context = useContext(GuestOrderContext)
  if (context === undefined) {
    throw new Error('useGuestOrder must be used within a GuestOrderProvider')
  }
  return context
}