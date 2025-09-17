import React from "react";
import {
  SimpleGrid,
  VStack,
  HStack,
  Text,
  Box,
  Progress,
  Card,
} from "@chakra-ui/react";
import {
  Calendar,
  DollarSign,
  MapPin,
  Clock,
  Star,
  Utensils,
  Camera,
  Activity,
} from "lucide-react";
import type { ItineraryPlan } from "../../types/itinerary-types";

interface ItineraryOverviewProps {
  itinerary: ItineraryPlan;
}

export const ItineraryOverview: React.FC<ItineraryOverviewProps> = ({
  itinerary,
}) => {
  // Calculate statistics
  const totalItems = itinerary.days.reduce(
    (acc, day) => acc + day.items.length,
    0
  );
  const restaurantCount = itinerary.days.reduce(
    (acc, day) =>
      acc + day.items.filter((item) => item.type === "restaurant").length,
    0
  );
  const attractionCount = itinerary.days.reduce(
    (acc, day) =>
      acc + day.items.filter((item) => item.type === "attraction").length,
    0
  );
  const activityCount = itinerary.days.reduce(
    (acc, day) =>
      acc + day.items.filter((item) => item.type === "activity").length,
    0
  );

  const averageRating =
    itinerary.days.reduce((acc, day) => {
      const dayRating =
        day.items.reduce((sum, item) => sum + item.rating, 0) /
        day.items.length;
      return acc + dayRating;
    }, 0) / itinerary.days.length;

  const totalWalkingDistance = itinerary.days.reduce((acc, day) => {
    const distance = parseFloat(day.walkingDistance.replace(" miles", ""));
    return acc + distance;
  }, 0);

  const overviewStats = [
    {
      title: "Total Duration",
      value: `${itinerary.totalDays} Days`,
      subvalue: `${totalItems} activities`,
      icon: Calendar,
      color: "blue.500",
      bgColor: "blue.50",
    },
    {
      title: "Estimated Cost",
      value: itinerary.totalEstimatedCost,
      subvalue: `Budget: ${itinerary.budget}`,
      icon: DollarSign,
      color: "green.500",
      bgColor: "green.50",
      progress: 75, // Assuming 75% of budget used
    },
    {
      title: "Walking Distance",
      value: `${totalWalkingDistance.toFixed(1)} mi`,
      subvalue: "Total walking",
      icon: MapPin,
      color: "purple.500",
      bgColor: "purple.50",
    },
    {
      title: "Average Rating",
      value: averageRating.toFixed(1),
      subvalue: "Based on reviews",
      icon: Star,
      color: "yellow.500",
      bgColor: "yellow.50",
    },
  ];

  const activityBreakdown = [
    {
      name: "Restaurants",
      count: restaurantCount,
      icon: Utensils,
      color: "red.500",
      percentage: (restaurantCount / totalItems) * 100,
    },
    {
      name: "Attractions",
      count: attractionCount,
      icon: Camera,
      color: "blue.500",
      percentage: (attractionCount / totalItems) * 100,
    },
    {
      name: "Activities",
      count: activityCount,
      icon: Activity,
      color: "green.500",
      percentage: (activityCount / totalItems) * 100,
    },
  ];

  return (
    <VStack gap={6} w="full">
      {/* Main Stats */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={6} w="full">
        {overviewStats.map((stat, index) => (
          <Card.Root key={index} p={6} bg="white" borderRadius="xl" shadow="lg">
            <VStack alignItems="start" gap={3}>
              <HStack justify="space-between" w="full">
                <Box
                  p={3}
                  borderRadius="lg"
                  bg={stat.bgColor}
                  color={stat.color}
                >
                  <stat.icon size={24} />
                </Box>
              </HStack>

              <VStack alignItems="start" gap={1}>
                <Text fontSize="2xl" fontWeight="bold" color="black">
                  {stat.value}
                </Text>
                <Text fontSize="sm" color="gray.600">
                  {stat.subvalue}
                </Text>
                <Text fontSize="xs" fontWeight="medium" color="gray.500">
                  {stat.title}
                </Text>
              </VStack>

              {stat.progress && (
                <Box w="full">
                  <Progress.Root
                    value={stat.progress}
                    size="sm"
                    borderRadius="full"
                    bg="gray.100"
                  />
                  <Text fontSize="xs" color="gray.500" mt={1}>
                    {stat.progress}% of budget
                  </Text>
                </Box>
              )}
            </VStack>
          </Card.Root>
        ))}
      </SimpleGrid>

      {/* Activity Breakdown */}
      <Card.Root w="full" p={6} bg="white" borderRadius="xl" shadow="lg">
        <VStack alignItems="start" gap={4}>
          <Text fontSize="lg" fontWeight="bold" color="black">
            Activity Breakdown
          </Text>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={4} w="full">
            {activityBreakdown.map((activity, index) => (
              <HStack key={index} gap={4} p={4} borderRadius="lg" bg="gray.50">
                <Box p={2} borderRadius="md" bg="white" color={activity.color}>
                  <activity.icon size={20} />
                </Box>
                <VStack alignItems="start" gap={0} flex="1">
                  <HStack justify="space-between" w="full">
                    <Text fontWeight="medium" color="black">
                      {activity.name}
                    </Text>
                    <Text fontSize="sm" fontWeight="bold" color="black">
                      {activity.count}
                    </Text>
                  </HStack>
                  <Progress.Root
                    value={activity.percentage}
                    size="xs"
                    w="full"
                    borderRadius="full"
                    bg="gray.200"
                  />
                  <Text fontSize="xs" color="gray.500">
                    {activity.percentage.toFixed(0)}% of activities
                  </Text>
                </VStack>
              </HStack>
            ))}
          </SimpleGrid>
        </VStack>
      </Card.Root>

      {/* Daily Highlights */}
      <Card.Root w="full" p={6} bg="white" borderRadius="xl" shadow="lg">
        <VStack alignItems="start" gap={4}>
          <Text fontSize="lg" fontWeight="bold" color="black">
            Daily Highlights
          </Text>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={4} w="full">
            {itinerary.days.map((day, index) => (
              <VStack
                key={index}
                alignItems="start"
                gap={2}
                p={4}
                borderRadius="lg"
                bg="gray.50"
              >
                <HStack justify="space-between" w="full">
                  <Text fontWeight="semibold" color="black">
                    Day {day.dayNumber}
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    {day.totalCost}
                  </Text>
                </HStack>

                <VStack alignItems="start" gap={1}>
                  {day.highlights.map((highlight, idx) => (
                    <Text key={idx} fontSize="sm" color="gray.700">
                      • {highlight}
                    </Text>
                  ))}
                </VStack>

                <HStack gap={4} pt={2}>
                  <HStack gap={1}>
                    <Clock size={12} color="gray" />
                    <Text fontSize="xs" color="gray.500">
                      {day.totalDuration}
                    </Text>
                  </HStack>
                  <HStack gap={1}>
                    <MapPin size={12} color="gray" />
                    <Text fontSize="xs" color="gray.500">
                      {day.walkingDistance}
                    </Text>
                  </HStack>
                </HStack>
              </VStack>
            ))}
          </SimpleGrid>
        </VStack>
      </Card.Root>
    </VStack>
  );
};

export default ItineraryOverview;
