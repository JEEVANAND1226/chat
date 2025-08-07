
// // src/components/ChatMessages.tsx


import React from "react";
import { VStack, Box, Flex, Text } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import BotMessage from "./BotMessage";
import UserMessage from "./UserMessage";
import { useAutoScroll } from "@/hooks/useAutoScroll";

export default function ChatMessages() {
  const { chats, activeChatIndex, loading } = useSelector((state: RootState) => state.chat);
  const username = useSelector((state: RootState) => state.user.username);
  const messages = chats[activeChatIndex] || [];

  const scrollRef = useAutoScroll([messages.length, activeChatIndex, loading]);

  return (
    <Box flex="1" overflow="hidden" p={4} bg="#f9fafb">
      <Flex justify="center" height="100%">
        <Box width="100%" maxW="760px" mx="auto" height="100%" display="flex" flexDirection="column">
          {messages.length === 0 ? (
            <Flex
              height="70vh"
              align="center"
              justify="center"
              color="gray.400"
              fontSize="2xl"
              fontFamily="Poppins"
              fontWeight="semibold"
            >
              <Text
                bgGradient="linear(to-r, #106d88 50%, #0c7d9a 86%)"
                bgClip="text"
                fontSize="5xl"
                fontWeight="semibold"
              >
                {username ? `Hello, ${username}` : "Hello, User"}
              </Text>
            </Flex>
          ) : (
            <Box
              ref={scrollRef}
              flex="1"
              overflowY="auto"
              display="flex"
              flexDirection="column"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#4b5563 #e5e5e5",
              }}
            >
              <VStack spacing={8} align="stretch" width="100%" pt={4} flexShrink={0}>
                {messages.map((msg, idx) =>
                  msg.sender === "user" ? (
                    <UserMessage key={idx} msg={msg} />
                  ) : (
                    <BotMessage
                      key={idx}
                      msg={msg}
                      isLast={idx === messages.length - 1}
                      loading={loading}
                    />
                  )
                )}
              </VStack>

              {/* Extra padding at bottom to ensure last message visible */}
              <Box minH="100px" flexShrink={0} />
            </Box>
          )}
        </Box>
      </Flex>
    </Box>
  );
}
