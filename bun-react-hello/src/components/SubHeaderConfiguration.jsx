import {
  Box,
  Container,
  Flex,
  HStack,
  Button,
  useColorModeValue,
} from '@chakra-ui/react'
import { useNavigate, useLocation } from 'react-router-dom'

const SubHeader = () => {
  const navigate = useNavigate()
  const location = useLocation()
  
  const bgColor = useColorModeValue('gray.50', 'gray.700')
  const activeColor = useColorModeValue('blue.500', 'blue.300')
  const inactiveColor = useColorModeValue('gray.600', 'gray.400')

  const isActive = (path) => location.pathname === path

  // Only show sub-header when on Integration or Plan pages
  const shouldShow = isActive('/integration') || isActive('/plan')

  if (!shouldShow) return null

  return (
    <Box bg={bgColor} borderBottom="1px" borderColor="gray.200">
      <Container maxW="7xl" py={3}>
        <Flex justify="flex-start" align="center">
          <HStack spacing={8}>
            <Button
              variant="ghost"
              color={isActive('/integration') ? activeColor : inactiveColor}
              fontWeight={isActive('/integration') ? 'semibold' : 'normal'}
              onClick={() => navigate('/integration')}
              _hover={{ bg: 'transparent' }}
              position="relative"
              size="sm"
            >
              Integration
              {isActive('/integration') && (
                <Box
                  position="absolute"
                  bottom="-3px"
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
              color={isActive('/plan') ? activeColor : inactiveColor}
              fontWeight={isActive('/plan') ? 'semibold' : 'normal'}
              onClick={() => navigate('/plan')}
              _hover={{ bg: 'transparent' }}
              position="relative"
              size="sm"
            >
              Plan
              {isActive('/plan') && (
                <Box
                  position="absolute"
                  bottom="-3px"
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
        </Flex>
      </Container>
    </Box>
  )
}

export default SubHeader 