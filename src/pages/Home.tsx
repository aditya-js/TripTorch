import React, { useState } from "react";
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Button,
  Input,
  Container,
  Grid,
  GridItem,
  Image,
  Card,
  Badge,
  SimpleGrid,
} from "@chakra-ui/react";
import {
  Search,
  MapPin,
  Star,
  Calendar,
  Heart,
  Shield,
  ArrowRight,
  Play,
  ChevronRight,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import useLiveLocation from "@/hooks/useNewLocation";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

interface Destination {
  name: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  price: string;
}

interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
  avatar: string;
}

const HomeScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [location, setLocation] = useState<string>("");

  const { location: liveLocation, getLocation } = useLiveLocation();

  const features: Feature[] = [
    {
      icon: Zap,
      title: "AI-Powered Recommendations",
      description:
        "Get personalized suggestions based on your preferences and travel history",
      color: "blue.500",
    },
    {
      icon: MapPin,
      title: "Local Expertise",
      description: "Access insider knowledge from local guides and hidden gems",
      color: "green.500",
    },
    {
      icon: Calendar,
      title: "Smart Itinerary Planning",
      description:
        "Create optimized travel plans that maximize your time and experiences",
      color: "purple.500",
    },
    {
      icon: Shield,
      title: "Safe Travel Insights",
      description: "Real-time safety information and places to avoid",
      color: "red.500",
    },
  ];

  const popularDestinations: Destination[] = [
    {
      name: "Bali, Indonesia",
      image:
        "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400",
      rating: 4.8,
      reviews: 2840,
      description: "Tropical paradise with temples",
      price: "From $899",
    },
    {
      name: "Tokyo, Japan",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
      rating: 4.9,
      reviews: 3560,
      description: "Modern city meets tradition",
      price: "From $1,299",
    },
    {
      name: "Santorini, Greece",
      image:
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400",
      rating: 4.7,
      reviews: 1920,
      description: "Stunning sunset views",
      price: "From $1,099",
    },
  ];

  const testimonials: Testimonial[] = [
    {
      name: "Sarah Chen",
      location: "San Francisco, CA",
      text: "TripTorch helped me discover amazing local restaurants I never would have found on my own!",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b278?w=100",
    },
    {
      name: "Mark Johnson",
      location: "New York, NY",
      text: "The AI recommendations were spot on. Saved me hours of planning and gave me the perfect itinerary.",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    },
    {
      name: "Elena Rodriguez",
      location: "Barcelona, Spain",
      text: "Love how it shows real-time safety info. Made me feel confident exploring new neighborhoods.",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    },
  ];

  return (
    <Box minH="100vh" bg="white">
      {/* Hero Section */}
      <Box
        bgGradient="linear(to-br, gray.50, white)"
        py={{ base: 16, md: 24 }}
        position="relative"
        overflow="hidden"
      >
        <Container maxW="8xl">
          <Grid
            templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
            gap={12}
            alignItems="center"
          >
            <GridItem>
              <VStack alignItems="start" gap={6}>
                <Badge
                  bg="black"
                  color="white"
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize="sm"
                  fontWeight="medium"
                >
                  AI-Powered Travel Assistant
                </Badge>

                <VStack alignItems="start" gap={4}>
                  <Text
                    fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }}
                    fontWeight="bold"
                    lineHeight="shorter"
                    color="black"
                  >
                    Discover Your Next{" "}
                    <Text as="span" color="blue.500">
                      Adventure
                    </Text>
                  </Text>

                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    color="gray.600"
                    maxW="500px"
                  >
                    Get personalized recommendations, local insights, and smart
                    itineraries powered by AI. Your perfect trip starts here.
                  </Text>
                </VStack>

                <HStack gap={4} w="full">
                  <Button
                    size="lg"
                    bg="black"
                    color="white"
                    _hover={{ bg: "gray.800" }}
                  >
                    <Text>Start Exploring</Text>
                    <ArrowRight size={20} />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    borderColor="gray.300"
                    _hover={{ bg: "gray.50" }}
                  >
                    <Play size={20} />
                    <Text>Watch Demo</Text>
                  </Button>
                </HStack>

                <HStack gap={6} pt={4}>
                  <VStack gap={0}>
                    <Text fontSize="2xl" fontWeight="bold" color="black">
                      10K+
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                      Happy Travelers
                    </Text>
                  </VStack>
                  <VStack gap={0}>
                    <Text fontSize="2xl" fontWeight="bold" color="black">
                      500+
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                      Destinations
                    </Text>
                  </VStack>
                  <VStack gap={0}>
                    <HStack gap={1}>
                      <Text fontSize="2xl" fontWeight="bold" color="black">
                        4.9
                      </Text>
                      <Star size={20} fill="gold" color="gold" />
                    </HStack>
                    <Text fontSize="sm" color="gray.500">
                      Rating
                    </Text>
                  </VStack>
                </HStack>
              </VStack>
            </GridItem>

            <GridItem>
              <Box position="relative">
                <Image
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600"
                  alt="Travel destination"
                  borderRadius="2xl"
                  shadow="2xl"
                  w="full"
                  h="500px"
                  objectFit="cover"
                />
                <Box
                  position="absolute"
                  top={4}
                  right={4}
                  bg="white"
                  p={3}
                  borderRadius="xl"
                  shadow="lg"
                >
                  <Button
                    bg="white"
                    color="gray.900"
                    onClick={() => {
                      getLocation();
                    }}
                  >
                    <HStack gap={2}>
                      <MapPin size={16} color="red" />
                      <Text fontSize="sm" fontWeight="medium">
                        {liveLocation?.city || "Live Location"}
                      </Text>
                    </HStack>
                  </Button>
                </Box>
              </Box>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      {/* Search Section */}
      <Box py={16} bg="white">
        <Container maxW="6xl">
          <VStack gap={8}>
            <VStack gap={4} textAlign="center">
              <Text fontSize="3xl" fontWeight="bold" color="black">
                Where do you want to go?
              </Text>
              <Text fontSize="lg" color="gray.600">
                Search destinations, restaurants, or experiences
              </Text>
            </VStack>

            <Card.Root w="full" maxW="4xl" shadow="xl" borderRadius="2xl">
              <Card.Body p={6}>
                <Grid
                  templateColumns={{ base: "1fr", md: "2fr 2fr 1fr" }}
                  gap={4}
                >
                  <GridItem>
                    <VStack alignItems="start" gap={2}>
                      <Text fontSize="sm" fontWeight="medium" color="gray.700">
                        What are you looking for?
                      </Text>
                      <Box position="relative" w="full">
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
                          placeholder="Restaurants, attractions, hotels..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          pl="40px"
                          size="lg"
                          border="1px solid"
                          borderColor="gray.300"
                          _focus={{
                            borderColor: "black",
                            boxShadow: "0 0 0 1px black",
                          }}
                        />
                      </Box>
                    </VStack>
                  </GridItem>

                  <GridItem>
                    <VStack alignItems="start" gap={2}>
                      <Text fontSize="sm" fontWeight="medium" color="gray.700">
                        Where?
                      </Text>
                      <Box position="relative" w="full">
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
                          placeholder="City, country, or region"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          pl="40px"
                          size="lg"
                          border="1px solid"
                          borderColor="gray.300"
                          _focus={{
                            borderColor: "black",
                            boxShadow: "0 0 0 1px black",
                          }}
                        />
                      </Box>
                    </VStack>
                  </GridItem>

                  <GridItem>
                    <VStack alignItems="start" gap={2} h="full">
                      <Text
                        fontSize="sm"
                        fontWeight="medium"
                        color="transparent"
                      >
                        Search
                      </Text>
                      <Button
                        size="lg"
                        // bg="black"
                        // color="white"
                        // _hover={{ bg: "gray.800" }}
                        w="full"
                        h="48px"
                      >
                        <Search size={20} />
                        <Text>Search</Text>
                      </Button>
                    </VStack>
                  </GridItem>
                </Grid>
              </Card.Body>
            </Card.Root>
          </VStack>
        </Container>
      </Box>

      {/* Features Section */}
      <Box py={20} bg="gray.50">
        <Container maxW="8xl">
          <VStack gap={16}>
            <VStack gap={4} textAlign="center">
              <Text fontSize="4xl" fontWeight="bold" color="black">
                Why Choose tripTorch?
              </Text>
              <Text fontSize="xl" color="gray.600" maxW="600px">
                Powered by advanced AI and local expertise to give you the
                perfect travel experience
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={8} w="full">
              {features.map((feature, index) => (
                <Card.Root
                  key={index}
                  bg="white"
                  shadow="lg"
                  borderRadius="xl"
                  overflow="hidden"
                >
                  <Card.Body p={8}>
                    <VStack gap={4} alignItems="start">
                      <Box
                        p={3}
                        borderRadius="lg"
                        bg={`${feature.color.split(".")[0]}.50`}
                        color={feature.color}
                      >
                        <feature.icon size={24} />
                      </Box>
                      <Text fontSize="xl" fontWeight="bold" color="black">
                        {feature.title}
                      </Text>
                      <Text color="gray.600" lineHeight="tall">
                        {feature.description}
                      </Text>
                    </VStack>
                  </Card.Body>
                </Card.Root>
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* Popular Destinations */}
      <Box py={20} bg="white">
        <Container maxW="8xl">
          <VStack gap={12}>
            <Flex w="full" justify="space-between" align="center">
              <VStack alignItems="start" gap={2}>
                <Text fontSize="4xl" fontWeight="bold" color="black">
                  Popular Destinations
                </Text>
                <Text fontSize="lg" color="gray.600">
                  Discover trending places loved by travelers
                </Text>
              </VStack>
              <Button
                variant="outline"
                borderColor="gray.300"
                _hover={{ bg: "gray.50" }}
              >
                <Text>View All</Text>
                <ChevronRight size={16} />
              </Button>
            </Flex>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={8} w="full">
              {popularDestinations.map((destination, index) => (
                <Card.Root
                  key={index}
                  overflow="hidden"
                  shadow="xl"
                  borderRadius="2xl"
                  cursor="pointer"
                  _hover={{
                    transform: "translateY(-4px)",
                    transition: "all 0.3s",
                  }}
                >
                  <Box position="relative">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      w="full"
                      h="250px"
                      objectFit="cover"
                    />
                    <Badge
                      position="absolute"
                      top={4}
                      right={4}
                      bg="white"
                      color="black"
                      px={3}
                      py={1}
                      borderRadius="full"
                      fontWeight="bold"
                    >
                      {destination.price}
                    </Badge>
                  </Box>
                  <Card.Body p={6}>
                    <VStack alignItems="start" gap={3}>
                      <Text fontSize="xl" fontWeight="bold" color="black">
                        {destination.name}
                      </Text>
                      <Text color="gray.600">{destination.description}</Text>
                      <HStack justify="space-between" w="full">
                        <HStack gap={1}>
                          <Star size={16} fill="gold" color="gold" />
                          <Text fontSize="sm" fontWeight="medium">
                            {destination.rating}
                          </Text>
                          <Text fontSize="sm" color="gray.500">
                            ({destination.reviews} reviews)
                          </Text>
                        </HStack>
                        <Heart size={20} color="gray" cursor="pointer" />
                      </HStack>
                    </VStack>
                  </Card.Body>
                </Card.Root>
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* Testimonials */}
      <Box py={20} bg="gray.900" color="white">
        <Container maxW="8xl">
          <VStack gap={12}>
            <VStack gap={4} textAlign="center">
              <Text fontSize="4xl" fontWeight="bold">
                What Our Travelers Say
              </Text>
              <Text fontSize="xl" color="gray.300">
                Join thousands of satisfied travelers worldwide
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 3 }} gap={8} w="full">
              {testimonials.map((testimonial, index) => (
                <Card.Root
                  key={index}
                  bg="gray.800"
                  border="1px solid"
                  borderColor="gray.700"
                  borderRadius="xl"
                >
                  <Card.Body p={6}>
                    <VStack gap={4} alignItems="start">
                      <HStack gap={1}>
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} size={16} fill="gold" color="gold" />
                        ))}
                      </HStack>
                      <Text color="gray.100" lineHeight="tall">
                        "{testimonial.text}"
                      </Text>
                      <HStack gap={3}>
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          w="50px"
                          h="50px"
                          borderRadius="full"
                          objectFit="cover"
                        />
                        <VStack alignItems="start" gap={0}>
                          <Text fontWeight="bold" color="white">
                            {testimonial.name}
                          </Text>
                          <Text fontSize="sm" color="gray.400">
                            {testimonial.location}
                          </Text>
                        </VStack>
                      </HStack>
                    </VStack>
                  </Card.Body>
                </Card.Root>
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box py={20} bg="black" color="white">
        <Container maxW="6xl">
          <VStack gap={8} textAlign="center">
            <VStack gap={4}>
              <Text fontSize="5xl" fontWeight="bold">
                Ready to Explore?
              </Text>
              <Text fontSize="xl" color="gray.300" maxW="600px">
                Join millions of travelers using AI to discover amazing
                destinations, restaurants, and experiences around the world.
              </Text>
            </VStack>

            <HStack gap={4}>
              <Button
                size="lg"
                bg="white"
                color="black"
                _hover={{ bg: "gray.100" }}
              >
                <Text>Get Started Free</Text>
                <ArrowRight size={20} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                borderColor="gray.600"
                color="white"
                _hover={{ bg: "gray.800" }}
              >
                <Text>Learn More</Text>
              </Button>
            </HStack>

            <HStack gap={8} pt={8}>
              <VStack gap={1}>
                <Text fontSize="sm" color="gray.400">
                  Free to use
                </Text>
                <Text fontSize="sm" color="gray.500">
                  No credit card required
                </Text>
              </VStack>
              <VStack gap={1}>
                <Text fontSize="sm" color="gray.400">
                  500+ destinations
                </Text>
                <Text fontSize="sm" color="gray.500">
                  Worldwide coverage
                </Text>
              </VStack>
              <VStack gap={1}>
                <Text fontSize="sm" color="gray.400">
                  24/7 support
                </Text>
                <Text fontSize="sm" color="gray.500">
                  Always here to help
                </Text>
              </VStack>
            </HStack>
          </VStack>
        </Container>
      </Box>
    </Box>
  );
};

export default HomeScreen;
