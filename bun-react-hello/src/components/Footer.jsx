import {
  Box,
  Container,
  Text,
  Card,
  CardBody,
  useColorModeValue,
} from '@chakra-ui/react'

const Footer = () => {
  const cardBg = useColorModeValue('white', 'gray.800')

  return (
    <Box mt="auto" py={4}>
      <Container maxW="7xl">
        <Card bg={cardBg} shadow="md">
          <CardBody>
            <Text textAlign="center" color="gray.600">
              Made with hot coffee and code. © {new Date().getFullYear()} layang.dev
            </Text>
          </CardBody>
        </Card>
      </Container>
    </Box>
  )
}

export default Footer 