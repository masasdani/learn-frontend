import {
  Box,
  VStack,
  Heading,
  Text,
  Card,
  CardBody,
  useColorModeValue,
} from '@chakra-ui/react'
import Layout from '../components/Layout'

const IntegrationPage = () => {
  const cardBg = useColorModeValue('white', 'gray.800')

  return (
    <Layout title="Integration">
      <VStack spacing={8} align="stretch">
        <Card bg={cardBg} shadow="md">
          <CardBody>
            <VStack spacing={4} align="start">
              <Heading size="lg">Integration</Heading>
              <Text color="gray.600">
                This page will contain integration settings and API configurations.
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    </Layout>
  )
}

export default IntegrationPage 