
// src/components/UserMessage.tsx
import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";

export default function UserMessage({ msg }: { msg: any }) {
  const words = msg.text?.split(" ") || [];

  return (
    <Flex justify="flex-end" width="100%" align="center">
      <Box
        
        color="#4b5563"
        p={3}
        borderRadius="xl"
        fontFamily="Poppins"
        fontSize="sm"
        maxW="70%"
        border="1px solid #4b5563"
      >
        <Flex wrap="wrap" gap={1}>
          {words.map((word: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined, idx: React.Key | null | undefined) => (
            <Text key={idx} fontSize="xl">{word}</Text>
          ))}
        </Flex>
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
              <Text fontFamily="poppins">📎 {msg.fileName}</Text>
            )}
          </Box>
        )}
      </Box>
    </Flex>
  );
}
