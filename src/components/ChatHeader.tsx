
// components/ChatHeader.tsx

import { Box, Text, Flex, Spacer } from "@chakra-ui/react";
import UserProfile from "./UserProfile";

export default function ChatHeader() {
  return (
    <Box bg="#1b1c1d" fontFamily="Poppins" p={4} >
      <Flex align="center">
        <Text fontSize="xl" fontWeight="bold" color="white">
          Scirex Chat
        </Text>
        <Spacer />
        <UserProfile name="User" email="user@gmail.com" />
      </Flex>
    </Box>
  );
}
