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

const ActivityPage = () => {
  const cardBg = useColorModeValue('white', 'gray.800')

  return (
    <Layout title="Activity">
      <VStack spacing={8} align="stretch">
        <Card bg={cardBg} shadow="md">
          <CardBody>
            <VStack spacing={4} align="start">
              <Heading size="lg">Activity</Heading>
              <Text color="gray.600">
                This page will display activity logs and user actions.
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    </Layout>
  )
}

export default ActivityPage 