import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Card,
  CardBody,
  CardHeader,
  FormControl,
  FormLabel,
  Input,
  Button,
  Avatar,
  Divider,
  useColorModeValue,
  useToast,
} from '@chakra-ui/react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import Layout from '../components/Layout'

const SettingsPage = () => {
  const { user } = useSelector((state) => state.auth)
  const toast = useToast()
  const cardBg = useColorModeValue('white', 'gray.800')
  
  const [formData, setFormData] = useState({
    name: user?.name || 'Admin User',
    email: user?.email || 'admin@example.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleProfileUpdate = () => {
    // Here you would typically make an API call to update the profile
    toast({
      title: 'Profile Updated',
      description: 'Your profile information has been updated successfully.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    })
  }

  const handlePasswordChange = () => {
    if (formData.newPassword !== formData.confirmPassword) {
      toast({
        title: 'Password Mismatch',
        description: 'New password and confirm password do not match.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
      return
    }
    
    // Here you would typically make an API call to change the password
    toast({
      title: 'Password Changed',
      description: 'Your password has been changed successfully.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    })
    
    // Clear password fields
    setFormData(prev => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    }))
  }

  return (
    <Layout title="Settings">
      <VStack spacing={8} align="stretch">
        {/* Profile Section */}
        <Card bg={cardBg} shadow="md">
          <CardHeader>
            <HStack spacing={4}>
              <Avatar size="lg" name={user?.name || 'Admin User'} />
              <VStack align="start" spacing={1}>
                <Heading size="md">Profile Settings</Heading>
                <Text color="gray.600">Update your profile information</Text>
              </VStack>
            </HStack>
          </CardHeader>
          <CardBody>
            <VStack spacing={4} align="stretch">
              <FormControl>
                <FormLabel>Full Name</FormLabel>
                <Input
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your full name"
                />
              </FormControl>
              
              <FormControl>
                <FormLabel>Email Address</FormLabel>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email address"
                />
              </FormControl>
              
              <Button colorScheme="blue" onClick={handleProfileUpdate}>
                Update Profile
              </Button>
            </VStack>
          </CardBody>
        </Card>

        {/* Password Section */}
        <Card bg={cardBg} shadow="md">
          <CardHeader>
            <Heading size="md">Change Password</Heading>
          </CardHeader>
          <CardBody>
            <VStack spacing={4} align="stretch">
              <FormControl>
                <FormLabel>Current Password</FormLabel>
                <Input
                  type="password"
                  value={formData.currentPassword}
                  onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                  placeholder="Enter your current password"
                />
              </FormControl>
              
              <FormControl>
                <FormLabel>New Password</FormLabel>
                <Input
                  type="password"
                  value={formData.newPassword}
                  onChange={(e) => handleInputChange('newPassword', e.target.value)}
                  placeholder="Enter your new password"
                />
              </FormControl>
              
              <FormControl>
                <FormLabel>Confirm New Password</FormLabel>
                <Input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="Confirm your new password"
                />
              </FormControl>
              
              <Button colorScheme="red" onClick={handlePasswordChange}>
                Change Password
              </Button>
            </VStack>
          </CardBody>
        </Card>

        {/* Account Information */}
        <Card bg={cardBg} shadow="md">
          <CardHeader>
            <Heading size="md">Account Information</Heading>
          </CardHeader>
          <CardBody>
            <VStack spacing={3} align="stretch">
              <HStack justify="space-between">
                <Text fontWeight="medium">Account Created:</Text>
                <Text color="gray.600">January 1, 2024</Text>
              </HStack>
              <HStack justify="space-between">
                <Text fontWeight="medium">Last Login:</Text>
                <Text color="gray.600">Today at 2:30 PM</Text>
              </HStack>
              <HStack justify="space-between">
                <Text fontWeight="medium">Account Status:</Text>
                <Text color="green.500">Active</Text>
              </HStack>
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    </Layout>
  )
}

export default SettingsPage 