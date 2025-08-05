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

const PlanPage = () => {
  const cardBg = useColorModeValue('white', 'gray.800')

  return (
    <Layout title="Plan">
      <VStack spacing={8} align="stretch">
        <Card bg={cardBg} shadow="md">
          <CardBody>
            <VStack spacing={4} align="start">
              <Heading size="lg">Plan</Heading>
              <Text color="gray.600">
                This page will contain plan and subscription management options.
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    </Layout>
  )
}

export default PlanPage 