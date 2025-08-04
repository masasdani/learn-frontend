import { Box, Container, VStack } from '@chakra-ui/react'
import Header from './Header'
import Footer from './Footer'

const Layout = ({ children, title = 'Dashboard' }) => {
  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      <Header title={title} />
      
      <Box flex="1" py={8}>
        <Container maxW="7xl">
          {children}
        </Container>
      </Box>
      
      <Footer />
    </Box>
  )
}

export default Layout 