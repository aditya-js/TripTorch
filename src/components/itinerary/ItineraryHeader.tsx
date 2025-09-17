import React from "react";
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Button,
  Container,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from "@chakra-ui/react";
import {
  MapPin,
  Calendar,
  Users,
  Share,
  Download,
  Heart,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { ItineraryPlan } from "../../types/itinerary-types";

interface ItineraryHeaderProps {
  itinerary: ItineraryPlan;
  onSave: () => void;
  onShare: () => void;
  onExport: () => void;
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
}

export const ItineraryHeader: React.FC<ItineraryHeaderProps> = ({
  itinerary,
  onSave,
  onShare,
  onExport,
  showFilters,
  setShowFilters,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Box bg="white" borderBottom="1px solid" borderColor="gray.200" py={6}>
      <Container maxW="8xl">
        <VStack gap={4} alignItems="start">
          {/* Breadcrumb */}
          <Breadcrumb.Root fontSize="sm" color="gray.600">
            <Breadcrumb.Item>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </Breadcrumb.Item>
            <BreadcrumbItem>
              <Breadcrumb.Link href="/itinerary">Itinerary</Breadcrumb.Link>
            </BreadcrumbItem>
            <Breadcrumb.Item isCurrentPage>
              <Breadcrumb.Link>{itinerary.title}</Breadcrumb.Link>
            </Breadcrumb.Item>
          </Breadcrumb.Root>

          <Flex
            w="full"
            justify="space-between"
            align="start"
            direction={{ base: "column", lg: "row" }}
            gap={4}
          >
            {/* Title and Details */}
            <VStack alignItems="start" gap={3}>
              <HStack gap={3}>
                <Text fontSize="3xl" fontWeight="bold" color="black">
                  {itinerary.title}
                </Text>
                <Badge
                  bg="green.100"
                  color="green.700"
                  px={3}
                  py={1}
                  borderRadius="full"
                >
                  <HStack gap={1}>
                    <Sparkles size={12} />
                    <Text fontSize="xs">AI Generated</Text>
                  </HStack>
                </Badge>
              </HStack>

              {/* Trip Details */}
              <HStack gap={6} flexWrap="wrap">
                <HStack gap={2}>
                  <MapPin size={18} color="gray" />
                  <Text color="gray.700" fontWeight="medium">
                    {itinerary.destination}
                  </Text>
                </HStack>
                <HStack gap={2}>
                  <Calendar size={18} color="gray" />
                  <Text color="gray.700">
                    {formatDate(itinerary.startDate)} -{" "}
                    {formatDate(itinerary.endDate)}
                  </Text>
                </HStack>
                <HStack gap={2}>
                  <Users size={18} color="gray" />
                  <Text color="gray.700">
                    {itinerary.travelers} traveler
                    {itinerary.travelers > 1 ? "s" : ""}
                  </Text>
                </HStack>
              </HStack>

              {/* Preferences */}
              <HStack gap={2} flexWrap="wrap">
                {itinerary.preferences.map((pref, index) => (
                  <Badge
                    key={index}
                    bg="blue.50"
                    color="blue.700"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                  >
                    {pref}
                  </Badge>
                ))}
              </HStack>

              {/* Budget */}
              <HStack gap={2}>
                <Text fontSize="sm" color="gray.600">
                  Budget:
                </Text>
                <Text fontSize="sm" fontWeight="semibold" color="green.600">
                  {itinerary.budget}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  (Est. {itinerary.totalEstimatedCost})
                </Text>
              </HStack>
            </VStack>

            {/* Action Buttons */}
            <HStack gap={3} flexWrap="wrap">
              <Button
                variant="outline"
                borderColor="gray.300"
                onClick={() => setShowFilters(!showFilters)}
                bg={showFilters ? "gray.100" : "white"}
                size="sm"
              >
                <SlidersHorizontal size={16} />
                Filters
              </Button>
              <Button
                variant="outline"
                borderColor="gray.300"
                onClick={onExport}
                size="sm"
              >
                <Download size={16} />
                Export
              </Button>
              <Button
                variant="outline"
                borderColor="gray.300"
                onClick={onShare}
                size="sm"
              >
                <Share size={16} />
                Share
              </Button>
              <Button
                bg="black"
                color="white"
                _hover={{ bg: "gray.800" }}
                onClick={onSave}
                size="sm"
              >
                <Heart size={16} />
                Save Itinerary
              </Button>
            </HStack>
          </Flex>
        </VStack>
      </Container>
    </Box>
  );
};

export default ItineraryHeader;
