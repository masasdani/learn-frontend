import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Text,
  VStack,
  HStack,
  Avatar,
  Badge,
  Card,
  CardBody,
  CardHeader,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useColorModeValue,
  Divider,
} from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/authSlice'

const DashboardPage = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const bgColor = useColorModeValue('gray.50', 'gray.900')
  const cardBg = useColorModeValue('white', 'gray.800')

  const handleLogout = () => {
    dispatch(logout())
  }

  const statsData = [
    {
      label: 'Total Users',
      value: '12,345',
      change: 12.5,
      changeType: 'increase',
      helpText: 'Since last month'
    },
    {
      label: 'Revenue',
      value: '$45,678',
      change: 8.2,
      changeType: 'increase',
      helpText: 'Since last month'
    },
    {
      label: 'Orders',
      value: '1,234',
      change: 3.1,
      changeType: 'decrease',
      helpText: 'Since last month'
    },
    {
      label: 'Conversion Rate',
      value: '3.45%',
      change: 1.8,
      changeType: 'increase',
      helpText: 'Since last month'
    }
  ]

  return (
    <Box minH="100vh" bg={bgColor}>
      {/* Header */}
      <Box bg={cardBg} shadow="sm" borderBottom="1px">
        <Container maxW="7xl" py={4}>
          <Flex justify="space-between" align="center">
            <Heading size="lg" color="brand.500">
              Dashboard
            </Heading>
            
            <HStack spacing={4}>
              <VStack spacing={0} align="end">
                <Text fontSize="sm" fontWeight="medium">
                  {user?.name || 'Admin User'}
                </Text>
                <Text fontSize="xs" color="gray.500">
                  {user?.email || 'admin@example.com'}
                </Text>
              </VStack>
              <Avatar size="sm" name={user?.name || 'Admin User'} />
              <Button
                size="sm"
                variant="outline"
                colorScheme="red"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </HStack>
          </Flex>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxW="7xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Welcome Section */}
          <Card bg={cardBg} shadow="md">
            <CardBody>
              <HStack spacing={4}>
                <VStack align="start" spacing={1}>
                  <Heading size="md">
                    Welcome back, {user?.name || 'Admin'}! 👋
                  </Heading>
                
                </VStack>
              </HStack>
            </CardBody>
          </Card>

          {/* Stats Grid */}
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
            {statsData.map((stat, index) => (
              <Card key={index} bg={cardBg} shadow="md">
                <CardBody>
                  <Stat>
                    <StatLabel color="gray.600">{stat.label}</StatLabel>
                    <StatNumber fontSize="2xl" fontWeight="bold">
                      {stat.value}
                    </StatNumber>
                    <StatHelpText>
                      <StatArrow 
                        type={stat.changeType} 
                        color={stat.changeType === 'increase' ? 'green.500' : 'red.500'}
                      />
                      {stat.change}% {stat.helpText}
                    </StatHelpText>
                  </Stat>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>

          {/* Content Cards */}
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
            <Card bg={cardBg} shadow="md">
              <CardHeader>
                <Heading size="md">Recent Activity</Heading>
              </CardHeader>
              <CardBody pt={0}>
                
              </CardBody>
            </Card>

            <Card bg={cardBg} shadow="md">
              <CardHeader>
                <Heading size="md">Quick Actions</Heading>
              </CardHeader>
              <CardBody pt={0}>
                <VStack spacing={4} align="stretch">
                  <Button variant="outline" size="lg">
                    View Reports
                  </Button>
                  <Button variant="outline" size="lg">
                    Manage Users
                  </Button>
                  <Button variant="outline" size="lg">
                    Settings
                  </Button>
                </VStack>
              </CardBody>
            </Card>
          </SimpleGrid>

          {/* Footer Info */}
          <Card bg={cardBg} shadow="md">
            <CardBody>
              <Text textAlign="center" color="gray.600">
               Made with hot coffee and code. © {new Date().getFullYear()} layang.dev
              </Text>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </Box>
  )
}

export default DashboardPage
