import React, { useState } from "react";
import { Box, Container, Grid, GridItem } from "@chakra-ui/react";
import { SearchHeader } from "../components/restaurants/SearchHeader";
import { FilterSidebar } from "../components/restaurants/FilterSideBar";
import { ResultsSection } from "../components/restaurants/ResultSelection";
import { searchResults } from "../mock-data/mockdata";
import type { FilterState } from "../types";

const SearchResultsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("restaurants");
  const [location, setLocation] = useState<string>("New York, NY");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [sortBy, setSortBy] = useState<string>("relevance");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [1, 4],
    rating: 0,
    distance: 25,
    categories: [],
    openNow: false,
  });

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <SearchHeader
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        location={location}
        setLocation={setLocation}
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
          {showFilters && (
            <GridItem>
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClose={() => setShowFilters(false)}
              />
            </GridItem>
          )}

          <GridItem>
            <ResultsSection
              searchQuery={searchQuery}
              location={location}
              results={searchResults}
              viewMode={viewMode}
              setViewMode={setViewMode}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
};

export default SearchResultsPage;
