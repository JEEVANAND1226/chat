
// src/components/BotMessage.tsx


import { Flex, Box, Button, Collapse } from "@chakra-ui/react";
import { useState } from "react";

export default function BotMessage({
  msg,
  isLast,
  loading,
}: {
  msg: any;
  isLast: boolean;
  loading: boolean;
}) {
  const [showReasoning, setShowReasoning] = useState(false);

  const thinkMatch = msg.text?.match(/<think>([\s\S]*?)<\/think>/);
  const reasoningContent = thinkMatch ? thinkMatch[1].trim() : null;
  const mainContent = msg.text?.replace(/<think>[\s\S]*?<\/think>/, "").trim();

  return (
    <Flex justify="flex-start" width="100%" align="flex-start">
      <Box fontFamily="Poppins" fontSize="sm" maxW="100%" display="flex" alignItems="flex-start">
        {/* Bot Icon */}
        <img
          src="/science-svgrepo-com.svg"
          alt="Science"
          style={{
            width: "32px",
            height: "32px",
            marginRight: "50px",
            marginTop: "4px",
            animation: loading && isLast ? "spin 1s linear infinite" : "none",
          }}
        />

        <Box>
          {/* Reasoning Toggle button AFTER main content */}
          {reasoningContent && (
            <>
              <Button
                size="sm"
                onClick={() => setShowReasoning(!showReasoning)}
                variant="ghost"
                bg="#f9fafb"
                color="#4b5563"
                mb={2}
                _hover={{bg:"#FFFFFF"}}
              >
                Reasoning
              </Button>

              <Collapse in={showReasoning} animateOpacity>
                <Box
                  bg="#FFFFFF"
                  color="#4b5563"
                  borderRadius="lg"
                  p={4}
                  fontSize="md"
                  whiteSpace="pre-wrap"
                  border="1px solid #106d88"
                >
                  <strong>Below is the entire thinking process the model went through to arrive at its response:</strong>
                  <br />
                  {reasoningContent}
                </Box>
              </Collapse>
            </>
          )}
          {/* Main Bot Message (Always visible) */}
          {mainContent && (
            <Box
              bg="#f9fafb"
              color="#4b5563"
              borderRadius="lg"
              p={3}
              fontSize="lg"
              whiteSpace="pre-wrap"
              mb={2}
            >
              {mainContent}
            </Box>
          )}

          
        </Box>
      </Box>

      {/* Spinner Keyframes */}
      <style>
        {`
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </Flex>
  );
}
