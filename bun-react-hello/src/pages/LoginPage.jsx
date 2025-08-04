import {
  Box,
  Button,
  Container,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  Text,
  Alert,
  AlertIcon,
  Card,
  CardBody,
  useColorModeValue,
} from '@chakra-ui/react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { mockLogin, clearError } from '../store/authSlice'
import { useEffect } from 'react'

const LoginPage = () => {
  const dispatch = useDispatch()
  const { loading, error } = useSelector((state) => state.auth)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const bgColor = useColorModeValue('gray.50', 'gray.900')
  const cardBg = useColorModeValue('white', 'gray.800')

  useEffect(() => {
    // Clear any existing errors when component mounts
    dispatch(clearError())
  }, [dispatch])

  const onSubmit = (data) => {
    dispatch(mockLogin(data))
  }

  return (
    <Box minH="100vh" bg={bgColor} py={12} px={6}>
      <Container maxW="md" centerContent>
        <VStack spacing={8} w="full">
          <VStack spacing={4}>
            <Heading size="lg" color="brand.500">
              Welcome Back
            </Heading>
            <Text color="gray.500" textAlign="center">
              Sign in to your account to continue
            </Text>
          </VStack>

          <Card w="full" bg={cardBg} shadow="lg">
            <CardBody>
              <form onSubmit={handleSubmit(onSubmit)}>
                <VStack spacing={6}>
                  {error && (
                    <Alert status="error" borderRadius="md">
                      <AlertIcon />
                      {error}
                    </Alert>
                  )}

                  <Box w="full" p={4} bg="blue.50" borderRadius="md" borderLeft="4px solid" borderLeftColor="blue.400">
                    <Text fontSize="sm" color="blue.700" fontWeight="medium">
                      Demo Credentials
                    </Text>
                    <Text fontSize="sm" color="blue.600">
                      Username: <strong>admin</strong>
                    </Text>
                    <Text fontSize="sm" color="blue.600">
                      Password: <strong>password</strong>
                    </Text>
                  </Box>

                  <FormControl isInvalid={errors.username}>
                    <FormLabel>Username</FormLabel>
                    <Input
                      type="text"
                      placeholder="Enter your username"
                      {...register('username', { 
                        required: 'Username is required',
                        minLength: { value: 3, message: 'Username must be at least 3 characters' }
                      })}
                    />
                    {errors.username && (
                      <Text color="red.500" fontSize="sm" mt={1}>
                        {errors.username.message}
                      </Text>
                    )}
                  </FormControl>

                  <FormControl isInvalid={errors.password}>
                    <FormLabel>Password</FormLabel>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      {...register('password', { 
                        required: 'Password is required',
                        minLength: { value: 6, message: 'Password must be at least 6 characters' }
                      })}
                    />
                    {errors.password && (
                      <Text color="red.500" fontSize="sm" mt={1}>
                        {errors.password.message}
                      </Text>
                    )}
                  </FormControl>

                  <Button
                    type="submit"
                    colorScheme="brand"
                    size="lg"
                    w="full"
                    isLoading={loading}
                    loadingText="Signing in..."
                  >
                    Sign In
                  </Button>
                </VStack>
              </form>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </Box>
  )
}

export default LoginPage
