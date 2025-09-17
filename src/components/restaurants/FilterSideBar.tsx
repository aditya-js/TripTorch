import React from "react";
import {
  VStack,
  HStack,
  Text,
  Button,
  Checkbox,
  Flex,
  IconButton,
  Separator,
  Slider,
  Card,
  Box,
} from "@chakra-ui/react";
import { X, Star } from "lucide-react";
import type { FilterState } from "../../types";
import { categories } from "../../mock-data/mockdata";

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  onClose: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onClose,
}) => {
  return (
    <Card.Root bg="white" borderRadius="xl" p={6}>
      <VStack gap={6} alignItems="start">
        <Flex w="full" justify="space-between" align="center">
          <Text fontSize="lg" fontWeight="bold">
            Filters
          </Text>
          <IconButton
            aria-label="Close filters"
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            <X size={16} />
          </IconButton>
        </Flex>

        <Separator />

        {/* Categories */}
        <VStack w="full" alignItems="start" gap={3}>
          <Text fontWeight="semibold">Categories</Text>
          {categories.map((category) => (
            <Checkbox.Root key={category.name}>
              <HStack gap={2}>
                <category.icon size={16} />
                <Text>{category.name}</Text>
                <Text fontSize="sm" color="gray.500">
                  ({category.count})
                </Text>
              </HStack>
            </Checkbox.Root>
          ))}
        </VStack>

        <Separator />

        {/* Price Range */}
        <VStack w="full" alignItems="start" gap={3}>
          <Text fontWeight="semibold">Price Range</Text>
          <Box w="full" px={2}>
            <Slider.Root
              min={1}
              max={4}
              step={1}
              value={[filters.priceRange[0]]}
              onValueChange={(value) =>
                onFilterChange("priceRange", [value[0], filters.priceRange[1]])
              }
            >
              <Slider.Track>
                <Slider.Range />
              </Slider.Track>
              <Slider.Thumb index={0} />
            </Slider.Root>
          </Box>
          <HStack w="full" justify="space-between">
            <Text fontSize="sm" color="gray.600">
              $
            </Text>
            <Text fontSize="sm" color="gray.600">
              $$
            </Text>
          </HStack>
        </VStack>

        <Separator />

        {/* Rating */}
        <VStack w="full" alignItems="start" gap={3}>
          <Text fontWeight="semibold">Minimum Rating</Text>
          {[4, 3, 2, 1].map((rating) => (
            <Checkbox.Root
              key={rating}
              checked={filters.rating === rating}
              onCheckedChange={() => onFilterChange("rating", rating)}
            >
              <HStack gap={1}>
                {[...Array(rating)].map((_, i) => (
                  <Star key={i} size={14} fill="gold" color="gold" />
                ))}
                <Text fontSize="sm">& up</Text>
              </HStack>
            </Checkbox.Root>
          ))}
        </VStack>

        <Separator />

        {/* Open Now */}
        <Checkbox.Root
          checked={filters.openNow}
          onCheckedChange={(checked) => onFilterChange("openNow", checked)}
        >
          Open now
        </Checkbox.Root>

        <Button w="full" variant="outline" borderColor="gray.300">
          Clear all filters
        </Button>
      </VStack>
    </Card.Root>
  );
};
