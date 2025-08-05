import { Box, Container, VStack, Heading } from '@chakra-ui/react'
import Header from './Header'
import SubHeaderConfiguration from './SubHeaderConfiguration'
import Footer from './Footer'

const Layout = ({ children, title = 'Dashboard' }) => {
  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      <Header />
      <SubHeaderConfiguration />
      
      <Box flex="1" py={4}>
        <Container maxW="7xl">
          <Box mb={8}>
            <Heading as="h3" size="lg" color="gray.900" fontWeight="bold" mb={2}>
              {title}
            </Heading>
          </Box>
          {children}
        </Container>
      </Box>
      
      <Footer />
    </Box>
  )
}

export default Layout 