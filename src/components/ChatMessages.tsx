// ChatMessages.tsx
import React from "react";
import {
  VStack,
  Box,
  HStack,
  Flex,
  Text,
  Button,
  Collapse,
  Spinner,
  useDisclosure,
} from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useAutoScroll } from "@/hooks/useAutoScroll";

export default function ChatMessages() {
  const { chats, activeChatIndex, loading } = useSelector((state: RootState) => state.chat);
  const username = useSelector((state: RootState) => state.user.username);
  const messages = chats[activeChatIndex] || [];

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
            <VStack spacing={8} align="stretch" width="100%">
              {messages.map((msg, idx) => {
                const isUser = msg.sender === "user";
                const isLastBot = !isUser && idx === messages.length - 1;

                return (
                  <Flex
                    key={idx}
                    justify={isUser ? "flex-end" : "flex-start"}
                    width="100%"
                    align="center"
                  >
                    {isUser ? (
                      // --- User Message ---
                      <Box
                        bg="#333537"
                        color="white"
                        p={3}
                        borderRadius="md"
                        fontFamily="Poppins"
                        fontSize="sm"
                        maxW="70%"
                      >
                        {msg.text && <Text fontSize="xl">{msg.text}</Text>}
                        {msg.fileUrl && (
                          <Box mt={2}>
                            {msg.fileName?.match(/\.(jpeg|jpg|png|gif)$/i) ? (
                              <img
                                src={msg.fileUrl}
                                alt={msg.fileName}
                                style={{
                                  maxWidth: "100%",
                                  maxHeight: "100px",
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
                      // --- Bot Message ---
                      <Box
                        fontFamily="Poppins"
                        fontSize="sm"
                        maxW="100%"
                        display="flex"
                        alignItems="flex-start"
                      >
                        <img
                          src="/science-svgrepo-com.svg"
                          alt="Science"
                          style={{
                            width: "20px",
                            height: "20px",
                            marginRight: "50px",
                            marginTop: "4px",
                            animation:
                              loading && isLastBot
                                ? "spin 1s linear infinite"
                                : undefined,
                          }}
                        />
                        <Box>
                          {msg.text && (
                            <Text color="white" fontSize="xl">
                              {msg.text}
                            </Text>
                          )}
                          {/* Always show the ThinkDropdown */}
                          <ThinkDropdown reasoning={msg.reasoning} />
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
                      </Box>
                    )}
                  </Flex>
                );
              })}

              {loading && (
                <Flex justify="flex-start" width="100%">
                  <HStack spacing={2} pt={1}>
                    <img
                      src="/science-svgrepo-com.svg"
                      alt="Loading"
                      style={{
                        width: "32px",
                        height: "32px",
                        animation: "spin 1s linear infinite",
                      }}
                    />
                    <style>
                      {`
                        @keyframes spin {
                          100% { transform: rotate(360deg); }
                        }
                      `}
                    </style>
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

// --------------------
// ThinkDropdown Component
// --------------------
interface ThinkDropdownProps {
  reasoning?: string;
}

const ThinkDropdown: React.FC<ThinkDropdownProps> = ({ reasoning }) => {
  const { isOpen, onToggle } = useDisclosure();
  const [loadingReason, setLoadingReason] = React.useState(false);
  const [content, setContent] = React.useState<string>("");

  const handleToggle = () => {
    if (!isOpen) {
      setLoadingReason(true);
      setTimeout(() => {
        setContent(reasoning ?? "");
        setLoadingReason(false);
        onToggle();
      }, 500);
    } else {
      onToggle();
    }
  };

  return (
    <VStack align="start" spacing={1} mt={2} mb={2}>
      <Button size="sm" variant="ghost" onClick={handleToggle}>
        {isOpen ? "Hide Reasoning ▲" : "Show Reasoning ▼"}
      </Button>
      <Collapse in={isOpen} animateOpacity>
        <Box
          p={3}
          border="1px solid"
          borderColor="gray.600"
          borderRadius="md"
          bg="#2a2b2c"
          w="full"
        >
          {loadingReason ? (
            <Spinner size="sm" />
          ) : (
            <Text whiteSpace="pre-wrap" color="#ddd">
              {content || "No reasoning available."}
            </Text>
          )}
        </Box>
      </Collapse>
    </VStack>
  );
};
