import React, { useState } from "react";
import {
  Box,
  Flex,
  HStack,
  VStack,
  Text,
  Input,
  Group,
  IconButton,
  Button,
  Avatar,
  Container,
  Badge,
  Spacer,
} from "@chakra-ui/react";
import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";
import {
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Search,
  Menu as MenuIcon,
  MapPin,
  Bell,
  User,
  Settings,
  LogOut,
  Compass,
  Calendar,
  Star,
  Heart,
} from "lucide-react";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Discover", icon: Compass, href: "/discover" },
    { name: "Itinerary", icon: Calendar, href: "/itinerary" },
    { name: "Favorites", icon: Heart, href: "/favorites" },
    { name: "Reviews", icon: Star, href: "/reviews" },
  ];

  const NavItem = ({ item, onClick }) => (
    <Button
      variant="ghost"
      onClick={onClick}
      color="gray.600"
      _hover={{ bg: "gray.100", color: "black" }}
      _active={{ bg: "gray.200" }}
    >
      <item.icon size={18} />
      <Text ml={2}>{item.name}</Text>
    </Button>
  );

  return (
    <Box
      position="fixed"
      top="0"
      zIndex="50"
      bg="white"
      borderBottom="1px solid"
      borderColor="gray.200"
      backdropFilter="blur(10px)"
      boxShadow="sm"
      width={"100%"}
    >
      <Container maxW="8xl" px={{ base: 4, sm: 6, lg: 8 }}>
        <Flex h="16" align="center" justify="space-between">
          {/* Logo */}
          <HStack gap={2} cursor="pointer">
            <Box position="relative">
              <Compass size={32} color="black" />
              <Box
                position="absolute"
                top="-2px"
                right="-2px"
                w="12px"
                h="12px"
                bg="black"
                borderRadius="full"
              />
            </Box>
            <Text fontSize="2xl" fontWeight="bold" color="black">
              tripTorch
            </Text>
          </HStack>

          {/* Desktop Navigation */}
          <HStack gap={6} display={{ base: "none", md: "flex" }}>
            {navItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </HStack>

          <Spacer />

          {/* Search Bar - Desktop */}
          <Box
            maxW="400px"
            w="full"
            mx={8}
            display={{ base: "none", lg: "block" }}
          >
            <Group attached>
              <Box position="relative" w="full">
                <Search
                  size={20}
                  color="gray"
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                    zIndex: 1,
                  }}
                />
                <Input
                  placeholder="Search destinations, restaurants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  bg="white"
                  border="1px solid"
                  borderColor="gray.300"
                  pl="40px"
                  pr="40px"
                  _focus={{
                    borderColor: "black",
                    boxShadow: "0 0 0 1px black",
                  }}
                  _hover={{ borderColor: "gray.400" }}
                />
                <MapPin
                  size={20}
                  color="gray"
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                    zIndex: 1,
                  }}
                />
              </Box>
            </Group>
          </Box>

          <Spacer />

          {/* Desktop Actions */}
          <HStack gap={3} display={{ base: "none", md: "flex" }}>
            {/* Notifications */}
            <Box position="relative">
              <IconButton
                aria-label="Notifications"
                variant="ghost"
                _hover={{ bg: "gray.100" }}
              >
                <Bell size={20} />
              </IconButton>
              <Badge
                position="absolute"
                top="-1"
                right="-1"
                bg="red.500"
                color="white"
                borderRadius="full"
                fontSize="xs"
                minW="20px"
                h="20px"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                3
              </Badge>
            </Box>

            {/* User Menu */}
            <MenuRoot>
              <MenuTrigger asChild>
                <Button
                  variant="ghost"
                  _hover={{ bg: "gray.100" }}
                  pl={2}
                  pr={3}
                >
                  <Avatar.Root size="sm" bg="black">
                    <User color="white" size={20} />
                  </Avatar.Root>
                  <Text fontSize="sm" color="gray.600" ml={3}>
                    John Doe
                  </Text>
                </Button>
              </MenuTrigger>
              <MenuContent>
                <Box
                  px={3}
                  py={2}
                  borderBottom="1px solid"
                  borderColor="gray.100"
                >
                  <Text fontSize="sm" fontWeight="semibold" color="black">
                    John Doe
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    john@example.com
                  </Text>
                </Box>
                <MenuItem
                  value="profile"
                  color="gray.700"
                  _hover={{ color: "black", bg: "gray.50" }}
                >
                  <User size={16} />
                  <Text ml={3}>Profile</Text>
                </MenuItem>
                <MenuItem
                  value="settings"
                  color="gray.700"
                  _hover={{ color: "black", bg: "gray.50" }}
                >
                  <Settings size={16} />
                  <Text ml={3}>Settings</Text>
                </MenuItem>
                <MenuItem
                  value="favorites"
                  color="gray.700"
                  _hover={{ color: "black", bg: "gray.50" }}
                >
                  <Heart size={16} />
                  <Text ml={3}>My Favorites</Text>
                </MenuItem>
                <MenuItem
                  value="trips"
                  color="gray.700"
                  _hover={{ color: "black", bg: "gray.50" }}
                >
                  <Calendar size={16} />
                  <Text ml={3}>My Trips</Text>
                </MenuItem>
                <MenuItem
                  value="signout"
                  color="red.600"
                  _hover={{ color: "red.700", bg: "red.50" }}
                >
                  <LogOut size={16} />
                  <Text ml={3}>Sign Out</Text>
                </MenuItem>
              </MenuContent>
            </MenuRoot>
          </HStack>

          {/* Mobile Menu Button */}
          <DrawerRoot
            open={isMobileMenuOpen}
            onOpenChange={(e) => setIsMobileMenuOpen(e.open)}
          >
            <DrawerTrigger asChild>
              <IconButton
                aria-label="Open menu"
                variant="ghost"
                _hover={{ bg: "gray.100" }}
                display={{ base: "flex", md: "none" }}
              >
                <MenuIcon size={24} />
              </IconButton>
            </DrawerTrigger>

            <DrawerBackdrop />
            <DrawerContent>
              <DrawerHeader borderBottomWidth="1px">
                <DrawerTitle>
                  <HStack gap={3}>
                    <Avatar.Root size="md" bg="black">
                      <User color="white" size={24} />
                    </Avatar.Root>
                    <VStack align="start" gap={0}>
                      <Text fontSize="md" fontWeight="semibold" color="black">
                        John Doe
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        john@example.com
                      </Text>
                    </VStack>
                  </HStack>
                </DrawerTitle>
                <DrawerCloseTrigger />
              </DrawerHeader>

              <DrawerBody>
                <VStack align="stretch" gap={1}>
                  {/* Navigation Items */}
                  {navItems.map((item) => (
                    <Button
                      key={item.name}
                      variant="ghost"
                      justifyContent="flex-start"
                      _hover={{ bg: "gray.50" }}
                      color="gray.600"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <item.icon size={20} />
                      <Text ml={3}>{item.name}</Text>
                    </Button>
                  ))}

                  <Box
                    borderTop="1px solid"
                    borderColor="gray.200"
                    mt={4}
                    pt={4}
                  >
                    <VStack align="stretch" gap={1}>
                      <Button
                        variant="ghost"
                        justifyContent="flex-start"
                        _hover={{ bg: "gray.50" }}
                        color="gray.600"
                      >
                        <Bell size={20} />
                        <Text ml={3}>Notifications</Text>
                        <Spacer />
                        <Badge
                          bg="red.500"
                          color="white"
                          borderRadius="full"
                          fontSize="xs"
                        >
                          3
                        </Badge>
                      </Button>
                      <Button
                        variant="ghost"
                        justifyContent="flex-start"
                        _hover={{ bg: "gray.50" }}
                        color="gray.600"
                      >
                        <Settings size={20} />
                        <Text ml={3}>Settings</Text>
                      </Button>
                      <Button
                        variant="ghost"
                        justifyContent="flex-start"
                        _hover={{ bg: "red.50" }}
                        color="red.600"
                      >
                        <LogOut size={20} />
                        <Text ml={3}>Sign Out</Text>
                      </Button>
                    </VStack>
                  </Box>
                </VStack>
              </DrawerBody>
            </DrawerContent>
          </DrawerRoot>
        </Flex>

        {/* Mobile Search Bar */}
        <Box pb={4} display={{ base: "block", lg: "none" }}>
          <Group attached>
            <Box position="relative" w="full">
              <Search
                size={20}
                color="gray"
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />
              <Input
                placeholder="Search destinations, restaurants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                bg="white"
                border="1px solid"
                borderColor="gray.300"
                pl="40px"
                pr="40px"
                _focus={{
                  borderColor: "black",
                  boxShadow: "0 0 0 1px black",
                }}
              />
              <MapPin
                size={20}
                color="gray"
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />
            </Box>
          </Group>
        </Box>
      </Container>
    </Box>
  );
};

export default Header;
