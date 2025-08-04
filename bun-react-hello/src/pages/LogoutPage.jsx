import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { logout } from '../store/authSlice' // Assuming this is your auth action

const LogoutPage = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(logout())
  }, [dispatch])

  return <Navigate to="/login" replace />
}

export default LogoutPage