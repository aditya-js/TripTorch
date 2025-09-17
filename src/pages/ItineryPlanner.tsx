import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  GridItem,
  VStack,
  HStack,
  Text,
  Button,
  Badge,
  Card,
  Flex,
  IconButton,
} from "@chakra-ui/react";
import {
  Calendar,
  Users,
  DollarSign,
  MapPin,
  Share,
  Download,
  Edit,
  Heart,
  Clock,
  Navigation,
  Sparkles,
} from "lucide-react";
import { ItineraryHeader } from "../components//itinerary/ItineraryHeader";
import { ItineraryOverview } from "../components/itinerary/ItineraryOverview";
import { DayPlan } from "../components/itinerary/DayPlan";
import { ItineraryFilters } from "../components/itinerary/ItineraryFilters";
import { mockItinerary } from "../mock-data/mockdata";
import type { ItineraryFilters as FilterState } from "../types/itinerary-types";

const ItineraryResultsPage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>({
    showTypes: ["restaurant", "attraction", "activity"],
    timeFilter: "all",
    priceRange: [0, 4],
    includeBookingRequired: true,
  });

  const itinerary = mockItinerary;
  const currentDay = itinerary.days.find(
    (day) => day.dayNumber === selectedDay
  );

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveItinerary = () => {
    // Implement save functionality
    console.log("Saving itinerary...");
  };

  const handleShareItinerary = () => {
    // Implement share functionality
    console.log("Sharing itinerary...");
  };

  const handleExportItinerary = () => {
    // Implement export functionality
    console.log("Exporting itinerary...");
  };

  return (
    <Box minH="100vh" bg="gray.50" marginTop="12px">
      {/* Header */}
      <ItineraryHeader
        itinerary={itinerary}
        onSave={handleSaveItinerary}
        onShare={handleShareItinerary}
        onExport={handleExportItinerary}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
      />

      <Container maxW="8xl" py={6}>
        <Grid
          templateColumns={{
            base: "1fr",
            lg: showFilters ? "300px 1fr" : "1fr",
          }}
          gap={6}
        >
          {/* Filters Sidebar */}
          {showFilters && (
            <GridItem>
              <ItineraryFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onClose={() => setShowFilters(false)}
              />
            </GridItem>
          )}

          {/* Main Content */}
          <GridItem>
            <VStack gap={6} alignItems="start">
              {/* Overview Cards */}
              <ItineraryOverview itinerary={itinerary} />

              {/* Day Navigation */}
              <Card.Root
                w="full"
                p={6}
                bg="white"
                borderRadius="xl"
                shadow="lg"
              >
                <VStack gap={4} alignItems="start">
                  <HStack justify="space-between" w="full">
                    <Text fontSize="xl" fontWeight="bold" color="black">
                      Daily Itinerary
                    </Text>
                    <Badge
                      bg="blue.100"
                      color="blue.700"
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

                  {/* Day Selector */}
                  <HStack gap={2} flexWrap="wrap">
                    {itinerary.days.map((day) => (
                      <Button
                        key={day.dayNumber}
                        size="sm"
                        variant={
                          selectedDay === day.dayNumber ? "solid" : "outline"
                        }
                        bg={selectedDay === day.dayNumber ? "black" : "white"}
                        color={
                          selectedDay === day.dayNumber ? "white" : "black"
                        }
                        borderColor="gray.300"
                        onClick={() => setSelectedDay(day.dayNumber)}
                        _hover={{
                          bg:
                            selectedDay === day.dayNumber
                              ? "gray.800"
                              : "gray.50",
                        }}
                      >
                        <Calendar size={14} />
                        <Text ml={2}>Day {day.dayNumber}</Text>
                      </Button>
                    ))}
                  </HStack>

                  {/* Day Summary */}
                  {currentDay && (
                    <HStack gap={6} flexWrap="wrap" pt={2}>
                      <HStack gap={2}>
                        <Clock size={16} color="gray" />
                        <Text fontSize="sm" color="gray.600">
                          {currentDay.totalDuration}
                        </Text>
                      </HStack>
                      <HStack gap={2}>
                        <DollarSign size={16} color="gray" />
                        <Text fontSize="sm" color="gray.600">
                          {currentDay.totalCost}
                        </Text>
                      </HStack>
                      <HStack gap={2}>
                        <Navigation size={16} color="gray" />
                        <Text fontSize="sm" color="gray.600">
                          {currentDay.walkingDistance} walking
                        </Text>
                      </HStack>
                    </HStack>
                  )}
                </VStack>
              </Card.Root>

              {/* Day Plan */}
              {currentDay && <DayPlan day={currentDay} filters={filters} />}

              {/* Action Buttons */}
              <Card.Root
                w="full"
                p={6}
                bg="white"
                borderRadius="xl"
                shadow="lg"
              >
                <VStack gap={4}>
                  <Text fontSize="lg" fontWeight="bold" color="black">
                    Ready to book your trip?
                  </Text>
                  <Text color="gray.600" textAlign="center">
                    Save this itinerary and start making reservations for
                    restaurants and attractions.
                  </Text>
                  <HStack gap={4}>
                    <Button
                      bg="black"
                      color="white"
                      _hover={{ bg: "gray.800" }}
                    >
                      <Heart size={16} />
                      Save Itinerary
                    </Button>
                    <Button variant="outline" borderColor="gray.300">
                      <Edit size={16} />
                      Customize Plan
                    </Button>
                  </HStack>
                </VStack>
              </Card.Root>
            </VStack>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
};

export default ItineraryResultsPage;
