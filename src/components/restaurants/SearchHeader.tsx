import React from "react";
import {
  Box,
  VStack,
  Grid,
  GridItem,
  Input,
  Button,
  Text,
  Container,
  Breadcrumb,
} from "@chakra-ui/react";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";

interface SearchHeaderProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  showFilters: boolean;
  setShowFilters: (value: boolean) => void;
}

export const SearchHeader: React.FC<SearchHeaderProps> = ({
  searchQuery,
  setSearchQuery,
  location,
  setLocation,
  showFilters,
  setShowFilters,
}) => {
  return (
    <Box
      bg="white"
      borderBottom="1px solid"
      marginTop={"20"}
      borderColor="gray.200"
      py={4}
    >
      <Container maxW="8xl">
        <VStack gap={4}>
          {/* Breadcrumb */}
          <Breadcrumb.Root w="full" fontSize="sm" color="gray.600">
            <Breadcrumb.Item>
              <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Breadcrumb.Link href="/search">Search</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Breadcrumb.Link>
                {searchQuery} in {location}
              </Breadcrumb.Link>
            </Breadcrumb.Item>
          </Breadcrumb.Root>

          {/* Search Bar */}
          <Grid
            templateColumns={{ base: "1fr", md: "2fr 2fr 1fr auto" }}
            gap={4}
            w="full"
          >
            <GridItem>
              <Box position="relative">
                <Search
                  size={20}
                  color="gray"
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 1,
                  }}
                />
                <Input
                  placeholder="What are you looking for?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  pl="40px"
                  bg="white"
                  border="1px solid"
                  borderColor="gray.300"
                  _focus={{
                    borderColor: "black",
                    boxShadow: "0 0 0 1px black",
                  }}
                />
              </Box>
            </GridItem>

            <GridItem>
              <Box position="relative">
                <MapPin
                  size={20}
                  color="gray"
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 1,
                  }}
                />
                <Input
                  placeholder="Where?"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  pl="40px"
                  bg="white"
                  border="1px solid"
                  borderColor="gray.300"
                  _focus={{
                    borderColor: "black",
                    boxShadow: "0 0 0 1px black",
                  }}
                />
              </Box>
            </GridItem>

            <GridItem>
              <Button w="full" h="40px">
                <Search size={16} />
                <Text ml={2}>Search</Text>
              </Button>
            </GridItem>

            <GridItem>
              <Button
                variant="outline"
                borderColor="gray.300"
                onClick={() => setShowFilters(!showFilters)}
                bg={showFilters ? "gray.100" : "white"}
              >
                Filters
                <SlidersHorizontal size={16} />
              </Button>
            </GridItem>
          </Grid>
        </VStack>
      </Container>
    </Box>
  );
};
