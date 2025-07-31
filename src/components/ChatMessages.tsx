
import { VStack, Box, Spinner, HStack, Flex, Text } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useAutoScroll } from "@/hooks/useAutoScroll"; // import your hook

export default function ChatMessages() {
  const { chats, activeChatIndex, loading } = useSelector((state: RootState) => state.chat);
  const username = useSelector((state: RootState) => state.user.username);
  const messages = chats[activeChatIndex] || [];

  // Attach auto-scroll to the chat container
  const scrollRef = useAutoScroll(messages);

  return (
    <Box flex="1" overflowY="auto" p={4} bg="#1b1c1d" ref={scrollRef}>
      <Flex justify="center" height="100%">
        <Box width="100%" maxW="760px" mx="auto">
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
                bgGradient="linear(to-r, #3874f3 50%, #4f9fff 86%)"
                bgClip="text"
                fontSize="5xl"
                fontWeight="semibold"
              >
                {username ? `Hello, ${username}` : "Hello, User"}
              </Text>
            </Flex>
          ) : (
            <VStack spacing={4} align="stretch" width="100%">
              {messages.map((msg, idx) => {
                const isUser = msg.sender === "user";
                return (
                  <Flex
                    key={idx}
                    justify={isUser ? "flex-end" : "flex-start"}
                    width="100%"
                  >
                    {isUser ? (
                      <Box
                        bg="#333537"
                        color="white"
                        p={3}
                        borderRadius="md"
                        fontFamily="Poppins"
                        fontSize="sm"
                        maxW="70%"
                      >
                        {msg.text && <Text>{msg.text}</Text>}
                        {msg.fileUrl && (
                          <Box mt={2}>
                            {msg.fileName?.match(/\.(jpeg|jpg|png|gif)$/i) ? (
                              <img
                                src={msg.fileUrl}
                                alt={msg.fileName}
                                style={{
                                  maxWidth: "100%",
                                  maxHeight: "200px",
                                  objectFit: "contain",
                                  borderRadius: "8px",
                                }}
                              />
                            ) : (
                              <Text>📎 {msg.fileName}</Text>
                            )}
                          </Box>
                        )}
                      </Box>
                    ) : (
                      <Box fontFamily="Poppins" fontSize="sm" maxW="70%">
                        {msg.text && <Text color="white">{msg.text}</Text>}
                        {msg.fileUrl && (
                          msg.fileName?.match(/\.(jpeg|jpg|png|gif)$/i) ? (
                            <img
                              src={msg.fileUrl}
                              alt={msg.fileName}
                              style={{
                                maxWidth: "100%",
                                maxHeight: "200px",
                                objectFit: "contain",
                                borderRadius: "8px",
                              }}
                            />
                          ) : (
                            <Text color="white">📎 {msg.fileName}</Text>
                          )
                        )}
                      </Box>
                    )}
                  </Flex>
                );
              })}
              {loading && (
                <Flex justify="flex-start" width="100%">
                  <HStack spacing={2} pt={1}>
                    <Spinner size="sm" color="#1a7283" />
                  </HStack>
                </Flex>
              )}
            </VStack>
          )}
        </Box>
      </Flex>
    </Box>
  );
}
