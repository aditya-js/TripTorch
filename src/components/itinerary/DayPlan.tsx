import React from "react";
import {
  VStack,
  HStack,
  Text,
  Box,
  Button,
  IconButton,
  Badge,
  Image,
  Flex,
  Card,
} from "@chakra-ui/react";

import {
  Clock,
  MapPin,
  Star,
  Phone,
  Globe,
  Navigation,
  Heart,
  Share,
  AlertCircle,
  CheckCircle,
  Utensils,
  Camera,
  Activity,
  Hotel,
  Coffee,
  Edit,
  MoreVertical,
} from "lucide-react";
import type {
  ItineraryDay,
  ItineraryItem,
  ItineraryFilters as FilterState,
  LucideIcon,
} from "../../types/itinerary-types";

interface DayPlanProps {
  day: ItineraryDay;
  filters: FilterState;
}

export const DayPlan: React.FC<DayPlanProps> = ({ day, filters }) => {
  const getTypeIcon = (type: string): LucideIcon => {
    switch (type) {
      case "restaurant":
        return Utensils;
      case "attraction":
        return Camera;
      case "activity":
        return Activity;
      case "hotel":
        return Hotel;
      case "transport":
        return Navigation;
      default:
        return MapPin;
    }
  };

  const getTypeColor = (type: string): string => {
    switch (type) {
      case "restaurant":
        return "red.500";
      case "attraction":
        return "blue.500";
      case "activity":
        return "green.500";
      case "hotel":
        return "purple.500";
      case "transport":
        return "orange.500";
      default:
        return "gray.500";
    }
  };

  const getPriceLevelDisplay = (level: number): string => {
    if (level === 0) return "Free";
    return "$".repeat(level);
  };

  const formatTime = (time: string): string => {
    return new Date(`2024-01-01 ${time}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Filter items based on current filters
  const filteredItems = day.items.filter((item) => {
    if (!filters.showTypes.includes(item.type)) return false;
    if (filters.timeFilter !== "all") {
      const hour = parseInt(item.time.split(":")[0]);
      if (filters.timeFilter === "morning" && (hour < 6 || hour >= 12))
        return false;
      if (filters.timeFilter === "afternoon" && (hour < 12 || hour >= 18))
        return false;
      if (filters.timeFilter === "evening" && (hour < 18 || hour >= 24))
        return false;
    }
    if (
      item.priceLevel < filters.priceRange[0] ||
      item.priceLevel > filters.priceRange[1]
    )
      return false;
    if (!filters.includeBookingRequired && item.bookingRequired) return false;
    return true;
  });

  return (
    <Card.Root w="full" bg="white" borderRadius="xl" shadow="lg">
      <Card.Body p={6}>
        <VStack alignItems="start" gap={6}>
          {/* Day Header */}
          <VStack alignItems="start" gap={2} w="full">
            <Text fontSize="xl" fontWeight="bold" color="black">
              {new Date(day.date).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </Text>
            <HStack gap={4} flexWrap="wrap">
              <Badge
                bg="blue.100"
                color="blue.700"
                px={3}
                py={1}
                borderRadius="full"
              >
                {filteredItems.length} activities
              </Badge>
              <Badge
                bg="green.100"
                color="green.700"
                px={3}
                py={1}
                borderRadius="full"
              >
                {day.totalCost}
              </Badge>
              <Badge
                bg="purple.100"
                color="purple.700"
                px={3}
                py={1}
                borderRadius="full"
              >
                {day.totalDuration}
              </Badge>
            </HStack>
          </VStack>

          {/* Timeline */}
          <VStack alignItems="start" gap={4} w="full" position="relative">
            {/* Timeline Line */}
            <Box
              position="absolute"
              left="24px"
              top="40px"
              bottom="0"
              w="2px"
              bg="gray.200"
              zIndex={0}
            />

            {filteredItems.map((item, index) => {
              const TypeIcon = getTypeIcon(item.type);
              const typeColor = getTypeColor(item.type);

              return (
                <Card.Root
                  key={item.id}
                  w="full"
                  bg="gray.50"
                  borderRadius="xl"
                  shadow="sm"
                  _hover={{ shadow: "md", transform: "translateY(-1px)" }}
                  transition="all 0.2s"
                  position="relative"
                  zIndex={1}
                >
                  <Flex direction={{ base: "column", md: "row" }}>
                    {/* Timeline Dot & Image */}
                    <Box position="relative" flexShrink={0}>
                      {/* Timeline Dot */}
                      <Box
                        position="absolute"
                        left="-36px"
                        top="20px"
                        w="12px"
                        h="12px"
                        bg={typeColor}
                        borderRadius="full"
                        border="3px solid white"
                        shadow="sm"
                        zIndex={2}
                      />

                      {/* Item Image */}
                      <Image
                        src={item.image}
                        alt={item.name}
                        w={{ base: "full", md: "200px" }}
                        h="150px"
                        objectFit="cover"
                        borderTopLeftRadius="xl"
                        borderTopRightRadius={{ base: "xl", md: "0" }}
                        borderBottomLeftRadius={{ base: "0", md: "xl" }}
                      />

                      {/* Type Badge */}
                      <Badge
                        position="absolute"
                        top={3}
                        left={3}
                        bg="white"
                        color={typeColor}
                        px={2}
                        py={1}
                        borderRadius="md"
                        fontSize="xs"
                        fontWeight="bold"
                      >
                        <HStack gap={1}>
                          <TypeIcon size={12} />
                          <Text>{item.category}</Text>
                        </HStack>
                      </Badge>
                    </Box>

                    {/* Content */}
                    <Card.Body p={6} flex="1">
                      <VStack alignItems="start" gap={4}>
                        {/* Header */}
                        <Flex w="full" justify="space-between" align="start">
                          <VStack alignItems="start" gap={1}>
                            <HStack gap={2}>
                              <Text
                                fontSize="lg"
                                fontWeight="bold"
                                color="black"
                              >
                                {item.name}
                              </Text>
                              {item.bookingRequired && (
                                <Badge
                                  bg="orange.100"
                                  color="orange.700"
                                  fontSize="xs"
                                  px={2}
                                  py={1}
                                >
                                  Booking Required
                                </Badge>
                              )}
                            </HStack>

                            <HStack gap={4}>
                              <HStack gap={1}>
                                <Clock size={14} color="gray" />
                                <Text
                                  fontSize="sm"
                                  fontWeight="medium"
                                  color="gray.700"
                                >
                                  {formatTime(item.time)}
                                </Text>
                              </HStack>
                              <HStack gap={1}>
                                <Text fontSize="sm" color="gray.500">
                                  •
                                </Text>
                                <Text fontSize="sm" color="gray.600">
                                  {item.duration}
                                </Text>
                              </HStack>
                              <HStack gap={1}>
                                <Star size={14} fill="gold" color="gold" />
                                <Text fontSize="sm" fontWeight="medium">
                                  {item.rating}
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                  ({item.reviews})
                                </Text>
                              </HStack>
                            </HStack>
                          </VStack>

                          <HStack gap={1}>
                            <IconButton
                              aria-label="Add to favorites"
                              size="sm"
                              variant="ghost"
                              color="gray.600"
                              _hover={{ color: "red.500" }}
                            >
                              <Heart size={16} />
                            </IconButton>
                            <IconButton
                              aria-label="More options"
                              size="sm"
                              variant="ghost"
                              color="gray.600"
                            >
                              <MoreVertical size={16} />
                            </IconButton>
                          </HStack>
                        </Flex>

                        {/* Description */}
                        <Text color="gray.700" fontSize="sm" lineHeight="tall">
                          {item.description}
                        </Text>

                        {/* Features */}
                        <HStack gap={2} flexWrap="wrap">
                          {item.features.slice(0, 4).map((feature, idx) => (
                            <Badge
                              key={idx}
                              bg="white"
                              color="gray.700"
                              border="1px solid"
                              borderColor="gray.200"
                              px={2}
                              py={1}
                              borderRadius="md"
                              fontSize="xs"
                            >
                              {feature}
                            </Badge>
                          ))}
                        </HStack>

                        {/* Tips */}
                        {item.tips.length > 0 && (
                          <Box p={3} bg="blue.50" borderRadius="lg" w="full">
                            <HStack alignItems="start" gap={2}>
                              <AlertCircle size={16} color="blue" />
                              <VStack alignItems="start" gap={1}>
                                <Text
                                  fontSize="sm"
                                  fontWeight="medium"
                                  color="blue.700"
                                >
                                  Pro Tips:
                                </Text>
                                {item.tips.slice(0, 2).map((tip, idx) => (
                                  <Text
                                    key={idx}
                                    fontSize="xs"
                                    color="blue.600"
                                  >
                                    • {tip}
                                  </Text>
                                ))}
                              </VStack>
                            </HStack>
                          </Box>
                        )}

                        {/* Location & Contact */}
                        <VStack alignItems="start" gap={1} w="full">
                          <HStack gap={2}>
                            <MapPin size={14} color="gray" />
                            <Text fontSize="sm" color="gray.600">
                              {item.address}
                            </Text>
                          </HStack>
                          {item.phone && (
                            <HStack gap={2}>
                              <Phone size={14} color="gray" />
                              <Text fontSize="sm" color="gray.600">
                                {item.phone}
                              </Text>
                            </HStack>
                          )}
                        </VStack>

                        {/* Actions */}
                        <HStack justify="space-between" w="full" pt={2}>
                          <VStack alignItems="start" gap={0}>
                            <Text fontSize="lg" fontWeight="bold" color="black">
                              {item.price}
                            </Text>
                            <Text fontSize="xs" color="gray.500">
                              {getPriceLevelDisplay(item.priceLevel)}
                            </Text>
                          </VStack>

                          <HStack gap={2}>
                            <Button
                              size="sm"
                              variant="outline"
                              borderColor="gray.300"
                            >
                              <Navigation size={14} />
                              Directions
                            </Button>
                            {item.bookingRequired ? (
                              <Button
                                size="sm"
                                bg="blue.500"
                                color="white"
                                _hover={{ bg: "blue.600" }}
                              >
                                <CheckCircle size={14} />
                                Book Now
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                bg="black"
                                color="white"
                                _hover={{ bg: "gray.800" }}
                              >
                                <Edit size={14} />
                                Customize
                              </Button>
                            )}
                          </HStack>
                        </HStack>
                      </VStack>
                    </Card.Body>
                  </Flex>
                </Card.Root>
              );
            })}
          </VStack>
        </VStack>
      </Card.Body>
    </Card.Root>
  );
};
