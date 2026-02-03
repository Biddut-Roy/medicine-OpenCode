'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { User, Address, AuthContextType } from '@/types'

type AuthAction = 
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'ADD_ADDRESS'; payload: Address }
  | { type: 'UPDATE_ADDRESS'; payload: { id: string; address: Partial<Address> } }
  | { type: 'DELETE_ADDRESS'; payload: string }

interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return {
        user: action.payload,
        isAuthenticated: true
      }
    
    case 'LOGOUT':
      return {
        user: null,
        isAuthenticated: false
      }
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null
      }
    
    case 'ADD_ADDRESS':
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          addresses: [...state.user.addresses, action.payload]
        }
      }
    
    case 'UPDATE_ADDRESS':
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          addresses: state.user.addresses.map(addr =>
            addr.id === action.payload.id
              ? { ...addr, ...action.payload.address }
              : addr
          )
        }
      }
    
    case 'DELETE_ADDRESS':
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          addresses: state.user.addresses.filter(addr => addr.id !== action.payload)
        }
      }
    
    default:
      return state
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        dispatch({ type: 'LOGIN', payload: parsedUser })
      } catch (error) {
        console.error('Error loading user from localStorage:', error)
      }
    }
  }, [])

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('user', JSON.stringify(state.user))
    } else {
      localStorage.removeItem('user')
    }
  }, [state.user])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Simulate API call - in production, this would be a real API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Check for demo account first
      if (email === 'user@example.com' && password === 'password') {
        const mockUser: User = {
          id: '1',
          email: 'user@example.com',
          firstName: 'John',
          lastName: 'Doe',
          phone: '+1234567890',
          addresses: [
            {
              id: '1',
              street: '123 Wellness Street',
              city: 'Health City',
              state: 'HC',
              zipCode: '12345',
              country: 'United States',
              isDefault: true
            }
          ],
          orders: [],
          createdAt: new Date('2024-01-01')
        }
        
        dispatch({ type: 'LOGIN', payload: mockUser })
        return true
      }

      // Check for registered users in localStorage
      const registeredUsers = localStorage.getItem('registeredUsers')
      if (registeredUsers) {
        try {
          const users = JSON.parse(registeredUsers)
          const foundUser = users.find((user: User & { password: string }) => user.email === email)
          
          if (foundUser && foundUser.password === password) {
            // Remove password from user object before storing in auth state
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { password, ...userWithoutPassword } = foundUser
            dispatch({ type: 'LOGIN', payload: userWithoutPassword })
            return true
          }
        } catch (error) {
          console.error('Error parsing registered users:', error)
        }
      }
      
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  const register = async (userData: Omit<User, 'id' | 'createdAt' | 'addresses' | 'orders'> & { password: string }): Promise<boolean> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Get existing registered users
      const existingUsersStr = localStorage.getItem('registeredUsers')
      const existingUsers = existingUsersStr ? JSON.parse(existingUsersStr) : []
      
      // Check if email already exists
      if (existingUsers.some((user: User & { password: string }) => user.email === userData.email)) {
        return false
      }
      
      const newUser: User & { password: string } = {
        ...userData,
        id: Date.now().toString(),
        addresses: [],
        orders: [],
        createdAt: new Date()
      }
      
      // Save to registered users
      existingUsers.push(newUser)
      localStorage.setItem('registeredUsers', JSON.stringify(existingUsers))
      
      // Remove password before storing in auth state
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...userWithoutPassword } = newUser
      dispatch({ type: 'LOGIN', payload: userWithoutPassword })
      return true
    } catch (error) {
      console.error('Registration error:', error)
      return false
    }
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
  }

  const updateUser = (userData: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: userData })
  }

  const addAddress = (address: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...address,
      id: Date.now().toString()
    }
    dispatch({ type: 'ADD_ADDRESS', payload: newAddress })
  }

  const updateAddress = (addressId: string, address: Partial<Address>) => {
    dispatch({ type: 'UPDATE_ADDRESS', payload: { id: addressId, address } })
  }

  const deleteAddress = (addressId: string) => {
    dispatch({ type: 'DELETE_ADDRESS', payload: addressId })
  }

  const value: AuthContextType = {
    user: state.user,
    login,
    register,
    logout,
    updateUser,
    addAddress,
    updateAddress,
    deleteAddress
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}