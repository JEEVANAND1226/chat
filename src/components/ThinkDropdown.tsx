// ThinkDropdown.tsx
import React from "react";
import { Box, Button, Collapse, Spinner, VStack, Text } from "@chakra-ui/react";
import { useDisclosure } from "@chakra-ui/react";

interface ThinkDropdownProps {
  reasoning?: string;
}

export const ThinkDropdown: React.FC<ThinkDropdownProps> = ({ reasoning }) => {
  const { isOpen, onToggle } = useDisclosure();
  const [loading, setLoading] = React.useState(false);
  const [content, setContent] = React.useState<string | null>(null);

  const handleToggle = () => {
    if (!isOpen) {
      setLoading(true);
      setTimeout(() => {
        setContent(reasoning ?? ""); // show blank or placeholder
        setLoading(false);
        onToggle();
      }, 500);
    } else {
      onToggle();
    }
  };

  return (
    <VStack align="start" spacing={2} mt={2}>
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
          {loading ? (
            <Spinner size="sm" />
          ) : (
            <Text whiteSpace="pre-wrap">
              {content || "No reasoning available."}
            </Text>
          )}
        </Box>
      </Collapse>
    </VStack>
  );
};
