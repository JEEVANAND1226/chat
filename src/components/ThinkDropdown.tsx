// // src/components/ThinkDropdown.tsx

import { Box, Collapse, IconButton, Text, HStack } from "@chakra-ui/react";
import { ChevronDownIcon, ChevronUpIcon } from "@chakra-ui/icons";
import { useState } from "react";

export default function ThinkDropdown({ reasoning }: { reasoning: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Box mb={2}>
      <HStack
        spacing={2}
        align="center"
        cursor="pointer"
        onClick={() => setIsOpen(!isOpen)}
        bg="#ffffff"
        px={3}
        py={2}
        borderRadius="md"
        width="fit-content"
      >
        <Text fontWeight="semibold" fontSize="sm" color="#4b5563">
          Reasoning
        </Text>
        <IconButton
          aria-label="Toggle Reasoning"
          icon={isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
          size="xs"
          variant="ghost"
        />
      </HStack>

      <Collapse in={isOpen} animateOpacity>
        <Box
          mt={2}
          p={3}
          bg="#eef2f8"
          color="#4b5563"
          borderRadius="md"
          fontSize="sm"
          whiteSpace="pre-wrap"
        >
          {reasoning}
        </Box>
      </Collapse>
    </Box>
  );
}
