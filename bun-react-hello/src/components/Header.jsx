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
} from '@chakra-ui/react'
import { ChevronDownIcon } from '@chakra-ui/icons'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../store/authSlice'

const Header = ({ title = 'Dashboard' }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const { isOpen, onOpen, onClose } = useDisclosure()
  
  const cardBg = useColorModeValue('white', 'gray.800')

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const handleSettings = () => {
    navigate('/settings')
    onClose()
  }

  return (
    <Box bg={cardBg} shadow="sm" borderBottom="1px">
      <Container maxW="7xl" py={4}>
        <Flex justify="space-between" align="center">
          <Heading size="lg" color="brand.500">
            {title}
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