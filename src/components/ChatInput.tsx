
// components/ChatInput.tsx

"use client";
import {
  VStack,
  Input,
  Box,
  Button,
  HStack,
  Avatar,
  Text
} from "@chakra-ui/react";
import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { addMessage, setLoading } from "@/store";
import { ArrowForwardIcon, AddIcon } from "@chakra-ui/icons";

export default function ChatInput() {
  const [text, setText] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useDispatch();
  const { activeChatIndex } = useSelector((state: RootState) => state.chat);
const sendText = async () => {
  if (!text.trim()) return;
  dispatch(addMessage({ chatIndex: activeChatIndex, message: { sender: "user", text } }));
  dispatch(setLoading(true));
  setText("");

  try {
    const res = await fetch("/api/nvd", { // <-- changed from /api/gemini to /api/nvd
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: text }),
    });
    const data = await res.json();
    dispatch(addMessage({ chatIndex: activeChatIndex, message: { sender: "bot", text: data.text || "No response from NVD." } }));
  } catch (err) {
    dispatch(addMessage({ chatIndex: activeChatIndex, message: { sender: "bot", text: "Failed to fetch NVD response." } }));
  } finally {
    dispatch(setLoading(false));
  }
};

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      dispatch(addMessage({ chatIndex: activeChatIndex, message: { sender: "user", fileUrl, fileName: file.name } }));
      dispatch(setLoading(true));
      setTimeout(() => {
        dispatch(addMessage({ chatIndex: activeChatIndex, message: { sender: "bot", text: `Received file: ${file.name}` } }));
        dispatch(setLoading(false));
      }, 1000);
    }
    if (e.target) e.target.value = "";
  };

  return (
    <VStack p={4} spacing={2} align="center" bg="#1b1c1d" width="100%" >
      <input type="file" ref={fileRef} onChange={handleFile} style={{ display: "none" }} />

      <Box
        bg="#1b1c1d"
        borderRadius="3xl"
        width="100%"
        maxW="760px"
        mx="auto"
        p={4}
        border="1px" borderColor="gray"
      >
        {/* Input Field */}
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendText()}
          placeholder="Ask Scirex..."
          bg="#1b1c1d"
          color="white"
          border="none"
          borderRadius="md"
          h="50px"
          mb={3}
          fontFamily="Poppins"
          _focus={{ boxShadow: "none" }}
          _placeholder={{ color: "gray" }}
        />

        {/* Button Row */}
        <HStack spacing={3} justify="space-between" width="100%">
          {/* Left: Add + Option Buttons */}
          <HStack spacing={2}>
            <Avatar
              size="md"
              bg="#1b1c1d"
              color="gray"
              onClick={() => fileRef.current?.click()}
              icon={<AddIcon />}
              _hover={{ color: "white", bg: "#3A3A42", boxShadow: "2px white" }}
            />
            <Button
              size="md"
              bg="#1b1c1d"
              borderRadius="full"
              fontFamily="Poppins"
              variant="ghost"
              color="gray"
              _hover={{ color: "white", bg: "#3A3A42" }}
            >
              Deep Research
            </Button>
            <Button
              size="md"
              bg="#1b1c1d"
              borderRadius="full"
              fontFamily="Poppins"
              variant="ghost"
              color="gray"
              _hover={{ color: "white", bg: "#3A3A42" }}
            >
              Canvas
            </Button>
            <Button
              size="md"
              bg="#1b1c1d"
              borderRadius="full"
              fontFamily="Poppins"
              variant="ghost"
              color="gray"
              _hover={{ color: "white", bg: "#3A3A42" }}
            >
              Image
            </Button>
          </HStack>

          {/* Right: Send Button */}
          <Avatar
            size="md"
            bg="#1b1c1d"
            color="gray"
            onClick={sendText}
            icon={<ArrowForwardIcon />}
            _hover={{ color: "white", bg: "#3A3A42", boxShadow: "2px white" }}
          />
        </HStack>
      </Box>

      <Text fontFamily="Poppins" color="gray " fontSize="md">AI can make mistakes.</Text>
    </VStack>
  );
}
