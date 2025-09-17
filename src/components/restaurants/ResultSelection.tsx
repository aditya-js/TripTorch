import React from "react";
import {
  VStack,
  HStack,
  Text,
  NativeSelect,
  IconButton,
  Flex,
  SimpleGrid,
  Center,
  Button,
} from "@chakra-ui/react";
import { List, Map } from "lucide-react";
import type { SearchResult } from "../../types";
import ResultCard from "./ResultCard";

interface ResultsSectionProps {
  searchQuery: string;
  location: string;
  results: SearchResult[];
  viewMode: "list" | "map";
  setViewMode: (mode: "list" | "map") => void;
  sortBy: string;
  setSortBy: (value: string) => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  searchQuery,
  location,
  results,
  viewMode,
  setViewMode,
  sortBy,
  setSortBy,
}) => {
  return (
    <VStack gap={6} alignItems="start">
      {/* Results Header */}
      <Flex w="full" justify="space-between" align="center">
        <VStack alignItems="start" gap={1}>
          <Text fontSize="2xl" fontWeight="bold" color="black">
            {searchQuery} in {location}
          </Text>
          <Text color="gray.600">{results.length} results found</Text>
        </VStack>

        <HStack gap={4}>
          <HStack gap={2}>
            <Text fontSize="sm" color="gray.600">
              Sort by:
            </Text>
            <NativeSelect.Root size="sm" maxW="150px">
              <NativeSelect.Field
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Rating</option>
                <option value="price">Price</option>
                <option value="distance">Distance</option>
              </NativeSelect.Field>
            </NativeSelect.Root>
          </HStack>

          <HStack gap={1}>
            <IconButton
              aria-label="List view"
              variant={viewMode === "list" ? "solid" : "outline"}
              bg={viewMode === "list" ? "black" : "white"}
              color={viewMode === "list" ? "white" : "black"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List size={16} />
            </IconButton>
            <IconButton
              aria-label="Map view"
              variant={viewMode === "map" ? "solid" : "outline"}
              bg={viewMode === "map" ? "black" : "white"}
              color={viewMode === "map" ? "white" : "black"}
              size="sm"
              onClick={() => setViewMode("map")}
            >
              <Map size={16} />
            </IconButton>
          </HStack>
        </HStack>
      </Flex>

      {/* Results Grid */}
      <SimpleGrid
        columns={{
          base: 1,
          md: viewMode === "list" ? 1 : 2,
          xl: viewMode === "list" ? 1 : 3,
        }}
        gap={6}
        w="full"
      >
        {results.map((result) => (
          <ResultCard key={result.id} result={result} viewMode={viewMode} />
        ))}
      </SimpleGrid>

      {/* Load More */}
      <Center w="full" pt={8}>
        <Button
          variant="outline"
          borderColor="gray.300"
          size="lg"
          _hover={{ bg: "gray.50" }}
        >
          Load more results
        </Button>
      </Center>
    </VStack>
  );
};
