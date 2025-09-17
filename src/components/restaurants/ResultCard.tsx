import React from "react";
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Button,
  Image,
  Badge,
  IconButton,
  Card,
} from "@chakra-ui/react";
import {
  Star,
  Heart,
  Share,
  MapPin,
  Phone,
  Navigation,
  ChevronRight,
  Utensils,
  Hotel,
  Camera,
  Coffee,
  ShoppingBag,
} from "lucide-react";
import type { SearchResult, LucideIcon } from "../../types";

interface ResultCardProps {
  result: SearchResult;
  viewMode: "list" | "map";
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, viewMode }) => {
  const getTypeIcon = (type: string): LucideIcon => {
    switch (type) {
      case "restaurant":
        return Utensils;
      case "hotel":
        return Hotel;
      case "attraction":
        return Camera;
      case "cafe":
        return Coffee;
      case "shopping":
        return ShoppingBag;
      default:
        return MapPin;
    }
  };

  const getPriceLevelDisplay = (level: number): string => {
    if (level === 0) return "Free";
    return "$".repeat(level);
  };

  const TypeIcon = getTypeIcon(result.type);

  return (
    <Card.Root
      overflow="hidden"
      shadow="lg"
      borderRadius="xl"
      cursor="pointer"
      _hover={{
        transform: "translateY(-2px)",
        transition: "all 0.3s",
        shadow: "xl",
      }}
    >
      <Flex
        direction={{
          base: "column",
          md: viewMode === "list" ? "row" : "column",
        }}
      >
        <Box position="relative" flexShrink={0}>
          <Image
            src={result.image}
            alt={result.name}
            w={{ base: "full", md: viewMode === "list" ? "300px" : "full" }}
            h="200px"
            objectFit="cover"
          />
          <Badge
            position="absolute"
            top={3}
            left={3}
            bg="white"
            color="black"
            px={2}
            py={1}
            borderRadius="md"
            fontSize="xs"
            fontWeight="bold"
          >
            <HStack gap={1}>
              <TypeIcon size={12} />
              <Text>
                {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
              </Text>
            </HStack>
          </Badge>
          <HStack position="absolute" top={3} right={3} gap={1}>
            <IconButton
              aria-label="Add to favorites"
              size="sm"
              bg="white"
              color="gray.600"
              _hover={{ color: "red.500" }}
            >
              <Heart size={16} />
            </IconButton>
            <IconButton
              aria-label="Share"
              size="sm"
              bg="white"
              color="gray.600"
            >
              <Share size={16} />
            </IconButton>
          </HStack>
          {result.openNow && (
            <Badge
              position="absolute"
              bottom={3}
              left={3}
              bg="green.500"
              color="white"
              px={2}
              py={1}
              borderRadius="md"
              fontSize="xs"
            >
              Open now
            </Badge>
          )}
        </Box>

        <Card.Body p={6} flex="1">
          <VStack alignItems="start" gap={3}>
            <VStack alignItems="start" gap={1}>
              <Text fontSize="xl" fontWeight="bold" color="black">
                {result.name}
              </Text>
              <HStack gap={4}>
                <HStack gap={1}>
                  <Star size={16} fill="gold" color="gold" />
                  <Text fontSize="sm" fontWeight="medium">
                    {result.rating}
                  </Text>
                  <Text fontSize="sm" color="gray.500">
                    ({result.reviews} reviews)
                  </Text>
                </HStack>
                <Text fontSize="sm" color="gray.500">
                  •
                </Text>
                <Text fontSize="sm" color="gray.600" fontWeight="medium">
                  {getPriceLevelDisplay(result.priceLevel)}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  •
                </Text>
                <Text fontSize="sm" color="gray.600">
                  {result.distance}
                </Text>
              </HStack>
            </VStack>

            <Text color="gray.700" fontSize="sm" lineHeight="tall">
              {result.description}
            </Text>

            <HStack gap={2} flexWrap="wrap">
              {result.features.slice(0, 3).map((feature, index) => (
                <Badge
                  key={index}
                  bg="gray.100"
                  color="gray.700"
                  px={2}
                  py={1}
                  borderRadius="md"
                  fontSize="xs"
                >
                  {feature}
                </Badge>
              ))}
              {result.features.length > 3 && (
                <Badge
                  bg="gray.100"
                  color="gray.700"
                  px={2}
                  py={1}
                  borderRadius="md"
                  fontSize="xs"
                >
                  +{result.features.length - 3} more
                </Badge>
              )}
            </HStack>

            <VStack alignItems="start" gap={1}>
              <HStack gap={2}>
                <MapPin size={14} color="gray" />
                <Text fontSize="sm" color="gray.600">
                  {result.location}
                </Text>
              </HStack>
              <HStack gap={2}>
                <Phone size={14} color="gray" />
                <Text fontSize="sm" color="gray.600">
                  {result.phone}
                </Text>
              </HStack>
            </VStack>

            <HStack w="full" justify="space-between" pt={2}>
              <VStack alignItems="start" gap={0}>
                <Text fontSize="lg" fontWeight="bold" color="black">
                  {result.price}
                </Text>
              </VStack>

              <HStack gap={2}>
                <Button size="sm" variant="outline" borderColor="gray.300">
                  Directions
                  <Navigation size={14} />
                </Button>
                <Button
                  size="sm"
                  bg="black"
                  color="white"
                  _hover={{ bg: "gray.800" }}
                >
                  <ChevronRight size={14} />
                  View Details
                </Button>
              </HStack>
            </HStack>
          </VStack>
        </Card.Body>
      </Flex>
    </Card.Root>
  );
};

export default ResultCard;
