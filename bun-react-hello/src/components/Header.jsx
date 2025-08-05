import {
  Box,
  Container,
  Flex,
  Heading,
  HStack,
  Avatar,
  VStack,
  Text,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  useColorModeValue,
  useDisclosure,
  Image,
} from '@chakra-ui/react'
import { ChevronDownIcon } from '@chakra-ui/icons'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import { logout } from '../store/authSlice'

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useSelector((state) => state.auth)
  const { isOpen, onOpen, onClose } = useDisclosure()
  
  const cardBg = useColorModeValue('white', 'gray.800')
  const activeColor = useColorModeValue('blue.500', 'blue.300')
  const inactiveColor = useColorModeValue('gray.600', 'gray.400')

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const handleSettings = () => {
    navigate('/settings')
    onClose()
  }

  const handleLogoClick = () => {
    navigate('/dashboard')
  }

  const isActive = (path) => location.pathname === path

  return (
    <Box bg={cardBg} shadow="sm" borderBottom="1px">
      <Container maxW="7xl" py={4}>
        <Flex justify="space-between" align="center">
          <HStack spacing={8}>
            <Box
              as="button"
              onClick={handleLogoClick}
              cursor="pointer"
              _hover={{ opacity: 0.8 }}
              transition="opacity 0.2s"
            >
              <Box
                w="132px"
                h="32px"
                bg="brand.500"
                borderRadius="md"
                display="flex"
                alignItems="center"
                justifyContent="center"
                color="white"
                fontWeight="bold"
                fontSize="sm"
              >
                LOGO
              </Box>
            </Box>
            
            {/* Navigation Menu */}
            <HStack spacing={6}>
              <Button
                variant="ghost"
                color={isActive('/dashboard') ? activeColor : inactiveColor}
                fontWeight={isActive('/dashboard') ? 'semibold' : 'normal'}
                onClick={() => navigate('/dashboard')}
                _hover={{ bg: 'transparent' }}
                position="relative"
              >
                Dashboard
                {isActive('/dashboard') && (
                  <Box
                    position="absolute"
                    bottom="-4px"
                    left="50%"
                    transform="translateX(-50%)"
                    w="20px"
                    h="2px"
                    bg={activeColor}
                    borderRadius="full"
                  />
                )}
              </Button>
              
              <Button
                variant="ghost"
                color={isActive('/activity') ? activeColor : inactiveColor}
                fontWeight={isActive('/activity') ? 'semibold' : 'normal'}
                onClick={() => navigate('/activity')}
                _hover={{ bg: 'transparent' }}
                position="relative"
              >
                Activity
                {isActive('/activity') && (
                  <Box
                    position="absolute"
                    bottom="-4px"
                    left="50%"
                    transform="translateX(-50%)"
                    w="20px"
                    h="2px"
                    bg={activeColor}
                    borderRadius="full"
                  />
                )}
              </Button>
              
              <Button
                variant="ghost"
                color={isActive('/integration') || isActive('/plan') ? activeColor : inactiveColor}
                fontWeight={isActive('/integration') || isActive('/plan') ? 'semibold' : 'normal'}
                onClick={() => navigate('/integration')}
                _hover={{ bg: 'transparent' }}
                position="relative"
              >
                Configuration
                {(isActive('/integration') || isActive('/plan')) && (
                  <Box
                    position="absolute"
                    bottom="-4px"
                    left="50%"
                    transform="translateX(-50%)"
                    w="20px"
                    h="2px"
                    bg={activeColor}
                    borderRadius="full"
                  />
                )}
              </Button>
            </HStack>
          </HStack>
          
          <HStack spacing={4}>
            <VStack spacing={0} align="end">
              <Text fontSize="sm" fontWeight="medium">
                {user?.name || 'Admin User'}
              </Text>
              <Text fontSize="xs" color="gray.500">
                {user?.email || 'admin@example.com'}
              </Text>
            </VStack>
            
            <Menu isOpen={isOpen} onClose={onClose}>
              <MenuButton
                as={Button}
                variant="ghost"
                size="sm"
                rightIcon={<ChevronDownIcon />}
                onClick={onOpen}
                p={0}
                minW="auto"
                h="auto"
              >
                <Avatar size="sm" name={user?.name || 'Admin User'} />
              </MenuButton>
              <MenuList>
                <MenuItem onClick={handleSettings}>
                  Settings
                </MenuItem>
                <MenuDivider />
                <MenuItem onClick={handleLogout} color="red.500">
                  Logout
                </MenuItem>
              </MenuList>
            </Menu>
          </HStack>
        </Flex>
      </Container>
    </Box>
  )
}

export default Header 