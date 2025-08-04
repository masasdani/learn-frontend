import { createSlice } from '@reduxjs/toolkit'

// Check for existing token in localStorage
const getInitialAuthState = () => {
  const token = localStorage.getItem('authToken')
  const user = localStorage.getItem('user')
  
  return {
    isAuthenticated: !!token,
    token: token || null,
    user: user ? JSON.parse(user) : null,
    loading: false,
    error: null
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialAuthState(),
  reducers: {
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },
    loginSuccess: (state, action) => {
      state.loading = false
      state.isAuthenticated = true
      state.token = action.payload.token
      state.user = action.payload.user
      state.error = null
      
      // Store in localStorage
      localStorage.setItem('authToken', action.payload.token)
      localStorage.setItem('user', JSON.stringify(action.payload.user))
    },
    loginFailure: (state, action) => {
      state.loading = false
      state.isAuthenticated = false
      state.token = null
      state.user = null
      state.error = action.payload
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.token = null
      state.user = null
      state.loading = false
      state.error = null
      
      // Remove from localStorage
      localStorage.removeItem('authToken')
      localStorage.removeItem('user')
    },
    clearError: (state) => {
      state.error = null
    }
  }
})

export const { loginStart, loginSuccess, loginFailure, logout, clearError } = authSlice.actions
export default authSlice.reducer

// Mock login thunk - replace with actual API call later
export const mockLogin = (credentials) => async (dispatch) => {
  dispatch(loginStart())
  
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock authentication logic
    if (credentials.username === 'admin' && credentials.password === 'password') {
      const mockToken = 'mock-jwt-token-' + Date.now()
      const mockUser = {
        id: 1,
        username: credentials.username,
        email: 'admin@example.com',
        name: 'Admin User'
      }
      
      dispatch(loginSuccess({ token: mockToken, user: mockUser }))
    } else {
      dispatch(loginFailure('Invalid username or password'))
    }
  } catch (error) {
    dispatch(loginFailure('Login failed. Please try again.'))
  }
}
