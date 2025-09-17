import React from "react";
import {
  VStack,
  HStack,
  Text,
  Button,
  Checkbox,
  Flex,
  IconButton,
  Box,
  Badge,
  RadioGroup,
  Card,
  Separator,
} from "@chakra-ui/react";
import {
  X,
  Utensils,
  Camera,
  Activity,
  Hotel,
  Navigation,
  Clock,
  DollarSign,
  AlertCircle,
  Sun,
  Sunset,
  Moon,
  Calendar,
} from "lucide-react";
import type { ItineraryFilters as FilterState } from "../../types/itinerary-types";

interface ItineraryFiltersProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  onClose: () => void;
}

export const ItineraryFilters: React.FC<ItineraryFiltersProps> = ({
  filters,
  onFilterChange,
  onClose,
}) => {
  const activityTypes = [
    {
      id: "restaurant",
      name: "Restaurants",
      icon: Utensils,
      color: "red.500",
      count: 8,
    },
    {
      id: "attraction",
      name: "Attractions",
      icon: Camera,
      color: "blue.500",
      count: 6,
    },
    {
      id: "activity",
      name: "Activities",
      icon: Activity,
      color: "green.500",
      count: 4,
    },
    { id: "hotel", name: "Hotels", icon: Hotel, color: "purple.500", count: 2 },
    {
      id: "transport",
      name: "Transport",
      icon: Navigation,
      color: "orange.500",
      count: 1,
    },
  ];

  const timeFilters = [
    {
      id: "all",
      name: "All Day",
      description: "6 AM - 11 PM",
      icon: Calendar,
      color: "blue.500",
    },
    {
      id: "morning",
      name: "Morning",
      description: "6 AM - 12 PM",
      icon: Sun,
      color: "yellow.500",
    },
    {
      id: "afternoon",
      name: "Afternoon",
      description: "12 PM - 6 PM",
      icon: Sunset,
      color: "orange.500",
    },
    {
      id: "evening",
      name: "Evening",
      description: "6 PM - 11 PM",
      icon: Moon,
      color: "purple.500",
    },
  ];

  const priceRanges = [
    { min: 0, max: 1, label: "Free - $", symbol: "Free/$", color: "green.500" },
    { min: 1, max: 2, label: "$ - $$", symbol: "$ - $$", color: "blue.500" },
    {
      min: 2,
      max: 3,
      label: "$$ - $$$",
      symbol: "$$ - $$$",
      color: "orange.500",
    },
    {
      min: 3,
      max: 4,
      label: "$$$ - $$$$",
      symbol: "$$$ - $$$$",
      color: "red.500",
    },
  ];

  const handleTypeToggle = (typeId: string) => {
    const newTypes = filters.showTypes.includes(typeId)
      ? filters.showTypes.filter((t) => t !== typeId)
      : [...filters.showTypes, typeId];
    onFilterChange("showTypes", newTypes);
  };

  const handleSelectAllTypes = () => {
    const allTypes = activityTypes.map((type) => type.id);
    onFilterChange("showTypes", allTypes);
  };

  const handleDeselectAllTypes = () => {
    onFilterChange("showTypes", []);
  };

  const isPriceRangeActive = (range: (typeof priceRanges)[0]) => {
    return (
      filters.priceRange[0] <= range.min && filters.priceRange[1] >= range.max
    );
  };

  const clearAllFilters = () => {
    onFilterChange("showTypes", [
      "restaurant",
      "attraction",
      "activity",
      "hotel",
      "transport",
    ]);
    onFilterChange("timeFilter", "all");
    onFilterChange("priceRange", [0, 4]);
    onFilterChange("includeBookingRequired", true);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.showTypes.length < 5) count++;
    if (filters.timeFilter !== "all") count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 4) count++;
    if (!filters.includeBookingRequired) count++;
    return count;
  };

  return (
    <Card.Root bg="white" borderRadius="xl" p={6} shadow="lg" h="fit-content">
      <VStack gap={6} alignItems="start">
        {/* Header */}
        <Flex w="full" justify="space-between" align="center">
          <HStack gap={2}>
            <Text fontSize="lg" fontWeight="bold" color="black">
              Filter Itinerary
            </Text>
            {getActiveFiltersCount() > 0 && (
              <Badge
                bg="blue.500"
                color="white"
                borderRadius="full"
                fontSize="xs"
                minW="20px"
                h="20px"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                {getActiveFiltersCount()}
              </Badge>
            )}
          </HStack>
          <IconButton
            aria-label="Close filters"
            variant="ghost"
            size="sm"
            onClick={onClose}
            _hover={{ bg: "gray.100" }}
          >
            <X size={16} />
          </IconButton>
        </Flex>

        <Separator />

        {/* Activity Types */}
        <VStack w="full" alignItems="start" gap={4}>
          <Flex w="full" justify="space-between" align="center">
            <Text fontWeight="semibold" color="black">
              Activity Types
            </Text>
            <HStack gap={1}>
              <Button
                size="xs"
                variant="ghost"
                onClick={handleSelectAllTypes}
                color="blue.600"
                _hover={{ bg: "blue.50" }}
              >
                All
              </Button>
              <Text fontSize="xs" color="gray.400">
                |
              </Text>
              <Button
                size="xs"
                variant="ghost"
                onClick={handleDeselectAllTypes}
                color="gray.600"
                _hover={{ bg: "gray.50" }}
              >
                None
              </Button>
            </HStack>
          </Flex>

          <VStack w="full" alignItems="start" gap={3}>
            {activityTypes.map((type) => {
              const isSelected = filters.showTypes.includes(type.id);
              return (
                <Box
                  key={type.id}
                  w="full"
                  p={3}
                  borderRadius="lg"
                  border="1px solid"
                  borderColor={isSelected ? type.color : "gray.200"}
                  bg={isSelected ? `${type.color.split(".")[0]}.50` : "white"}
                  cursor="pointer"
                  onClick={() => handleTypeToggle(type.id)}
                  _hover={{
                    borderColor: isSelected ? type.color : "gray.400",
                    bg: isSelected
                      ? `${type.color.split(".")[0]}.50`
                      : "gray.50",
                  }}
                  transition="all 0.2s"
                >
                  <HStack justify="space-between">
                    <HStack gap={3}>
                      <Box
                        p={2}
                        borderRadius="md"
                        bg={isSelected ? "white" : "gray.100"}
                        color={isSelected ? type.color : "gray.500"}
                        shadow={isSelected ? "sm" : "none"}
                      >
                        <type.icon size={18} />
                      </Box>
                      <VStack alignItems="start" gap={0}>
                        <Text fontSize="sm" fontWeight="medium" color="black">
                          {type.name}
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          {type.count} activities
                        </Text>
                      </VStack>
                    </HStack>
                    <Checkbox.Root
                      checked={isSelected}
                      onCheckedChange={() => handleTypeToggle(type.id)}
                      colorScheme={type.color.split(".")[0]}
                    />
                  </HStack>
                </Box>
              );
            })}
          </VStack>
        </VStack>

        <Separator />

        {/* Time of Day */}
        <VStack w="full" alignItems="start" gap={4}>
          <Text fontWeight="semibold" color="black">
            Time of Day
          </Text>

          <RadioGroup.Root
            value={filters.timeFilter}
            onValueChange={(value) => onFilterChange("timeFilter", value)}
            w="full"
          >
            <VStack w="full" alignItems="start" gap={3}>
              {timeFilters.map((timeOption) => {
                const isActive = filters.timeFilter === timeOption.id;
                return (
                  <Box
                    key={timeOption.id}
                    w="full"
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor={isActive ? timeOption.color : "gray.200"}
                    bg={
                      isActive
                        ? `${timeOption.color.split(".")[0]}.50`
                        : "white"
                    }
                    cursor="pointer"
                    onClick={() => onFilterChange("timeFilter", timeOption.id)}
                    _hover={{
                      borderColor: isActive ? timeOption.color : "gray.400",
                      bg: isActive
                        ? `${timeOption.color.split(".")[0]}.50`
                        : "gray.50",
                    }}
                    transition="all 0.2s"
                  >
                    <HStack justify="space-between">
                      <HStack gap={3}>
                        <Box
                          p={2}
                          borderRadius="md"
                          bg={isActive ? "white" : "gray.100"}
                          color={isActive ? timeOption.color : "gray.500"}
                          shadow={isActive ? "sm" : "none"}
                        >
                          <timeOption.icon size={18} />
                        </Box>
                        <VStack alignItems="start" gap={0}>
                          <Text fontSize="sm" fontWeight="medium" color="black">
                            {timeOption.name}
                          </Text>
                          <Text fontSize="xs" color="gray.600">
                            {timeOption.description}
                          </Text>
                        </VStack>
                      </HStack>
                      <RadioGroup.Item
                        value={timeOption.id}
                        colorScheme={timeOption.color.split(".")[0]}
                      />
                    </HStack>
                  </Box>
                );
              })}
            </VStack>
          </RadioGroup.Root>
        </VStack>

        <Separator />

        {/* Price Range */}
        <VStack w="full" alignItems="start" gap={4}>
          <Text fontWeight="semibold" color="black">
            Price Range
          </Text>

          <VStack w="full" alignItems="start" gap={3}>
            {priceRanges.map((range) => {
              const isActive = isPriceRangeActive(range);
              return (
                <Box
                  key={`${range.min}-${range.max}`}
                  w="full"
                  p={4}
                  borderRadius="lg"
                  border="1px solid"
                  borderColor={isActive ? range.color : "gray.200"}
                  bg={isActive ? `${range.color.split(".")[0]}.50` : "white"}
                  cursor="pointer"
                  onClick={() =>
                    onFilterChange("priceRange", [range.min, range.max])
                  }
                  _hover={{
                    borderColor: isActive ? range.color : "gray.400",
                    bg: isActive
                      ? `${range.color.split(".")[0]}.50`
                      : "gray.50",
                  }}
                  transition="all 0.2s"
                >
                  <HStack justify="space-between">
                    <HStack gap={3}>
                      <Box
                        p={2}
                        borderRadius="md"
                        bg={isActive ? "white" : "gray.100"}
                        color={isActive ? range.color : "gray.500"}
                        shadow={isActive ? "sm" : "none"}
                      >
                        <DollarSign size={18} />
                      </Box>
                      <VStack alignItems="start" gap={0}>
                        <Text fontSize="sm" fontWeight="medium" color="black">
                          {range.symbol}
                        </Text>
                        <Text fontSize="xs" color="gray.600">
                          {range.label}
                        </Text>
                      </VStack>
                    </HStack>
                    {isActive && (
                      <Badge
                        bg={range.color}
                        color="white"
                        borderRadius="full"
                        fontSize="xs"
                      >
                        Selected
                      </Badge>
                    )}
                  </HStack>
                </Box>
              );
            })}
          </VStack>
        </VStack>

        <Separator />

        {/* Additional Options */}
        <VStack w="full" alignItems="start" gap={4}>
          <Text fontWeight="semibold" color="black">
            Booking Options
          </Text>

          <Box
            w="full"
            p={4}
            borderRadius="lg"
            border="1px solid"
            borderColor={
              filters.includeBookingRequired ? "orange.400" : "gray.200"
            }
            bg={filters.includeBookingRequired ? "orange.50" : "white"}
            cursor="pointer"
            onClick={() =>
              onFilterChange(
                "includeBookingRequired",
                !filters.includeBookingRequired
              )
            }
            _hover={{
              borderColor: filters.includeBookingRequired
                ? "orange.400"
                : "gray.400",
              bg: filters.includeBookingRequired ? "orange.50" : "gray.50",
            }}
            transition="all 0.2s"
          >
            <HStack justify="space-between">
              <HStack gap={3}>
                <Box
                  p={2}
                  borderRadius="md"
                  bg={filters.includeBookingRequired ? "white" : "gray.100"}
                  color={
                    filters.includeBookingRequired ? "orange.500" : "gray.500"
                  }
                  shadow={filters.includeBookingRequired ? "sm" : "none"}
                >
                  <AlertCircle size={18} />
                </Box>
                <VStack alignItems="start" gap={0}>
                  <Text fontSize="sm" fontWeight="medium" color="black">
                    Include Advance Booking Required
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    Shows restaurants & attractions needing reservations
                  </Text>
                </VStack>
              </HStack>
              <Checkbox.Root
                checked={filters.includeBookingRequired}
                onCheckedChange={(checked) =>
                  onFilterChange("includeBookingRequired", checked)
                }
                colorScheme="orange"
              />
            </HStack>
          </Box>
        </VStack>

        <Separator />

        {/* Filter Summary */}
        <VStack w="full" alignItems="start" gap={3}>
          <Text fontWeight="semibold" color="black">
            Active Filters Summary
          </Text>

          {getActiveFiltersCount() === 0 ? (
            <Text fontSize="sm" color="gray.500" fontStyle="italic">
              No filters applied - showing all activities
            </Text>
          ) : (
            <VStack w="full" alignItems="start" gap={2}>
              <HStack gap={2} flexWrap="wrap">
                {filters.showTypes.length < 5 && (
                  <Badge
                    bg="blue.100"
                    color="blue.700"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                  >
                    {filters.showTypes.length}/{activityTypes.length} activity
                    types
                  </Badge>
                )}
                {filters.timeFilter !== "all" && (
                  <Badge
                    bg="green.100"
                    color="green.700"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                  >
                    {timeFilters.find((t) => t.id === filters.timeFilter)?.name}{" "}
                    only
                  </Badge>
                )}
                {(filters.priceRange[0] > 0 || filters.priceRange[1] < 4) && (
                  <Badge
                    bg="purple.100"
                    color="purple.700"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                  >
                    {priceRanges.find((r) => isPriceRangeActive(r))?.symbol ||
                      "Custom price"}
                  </Badge>
                )}
                {!filters.includeBookingRequired && (
                  <Badge
                    bg="orange.100"
                    color="orange.700"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                  >
                    No advance booking
                  </Badge>
                )}
              </HStack>
            </VStack>
          )}
        </VStack>

        <Separator />

        {/* Action Buttons */}
        <VStack w="full" gap={3}>
          <Button
            w="full"
            bg="black"
            color="white"
            _hover={{ bg: "gray.800" }}
            onClick={onClose}
            size="md"
          >
            Apply Filters ({getActiveFiltersCount()} active)
          </Button>

          <Button
            w="full"
            variant="outline"
            borderColor="gray.300"
            onClick={clearAllFilters}
            size="sm"
            _hover={{ bg: "gray.50" }}
            isDisabled={getActiveFiltersCount() === 0}
          >
            Clear All Filters
          </Button>
        </VStack>

        {/* Footer Info */}
        <Box w="full" pt={2}>
          <Text fontSize="xs" color="gray.500" textAlign="center">
            Filters help you customize your itinerary to match your preferences
            and schedule.
          </Text>
        </Box>
      </VStack>
    </Card.Root>
  );
};

export default ItineraryFilters;
