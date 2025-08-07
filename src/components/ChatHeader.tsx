
// components/ChatHeader.tsx

import { Box, Text, Flex, Spacer } from "@chakra-ui/react";
import UserProfile from "./UserProfile";

export default function ChatHeader() {
  return (
    <Box bg="#FFFFFF" fontFamily="Poppins" p={4} >
      <Flex align="center">
        <Text fontSize="xl" fontWeight="bold" color="#27272a">
          Scirex Chat
        </Text>
        <Spacer />
        <UserProfile name="User" email="user@gmail.com" />
      </Flex>
    </Box>
  );
}
