
// // components/ChatInput.tsx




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
import { addMessage, setLoading, appendBotMessage } from "@/store";
import { ArrowForwardIcon, AddIcon } from "@chakra-ui/icons";
import { fetchNVDStream } from "@/app/lib/nvdActions"; 
export default function ChatInput() {
  const [text, setText] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useDispatch();
  const { activeChatIndex } = useSelector((state: RootState) => state.chat);

  const sendText = () => {
    if (!text.trim()) return;

    // Add User Message
    dispatch(addMessage({ chatIndex: activeChatIndex, message: { sender: "user", text } }));

    // Add Empty Bot Message Placeholder
    dispatch(addMessage({ chatIndex: activeChatIndex, message: { sender: "bot", text: "" } }));
    dispatch(setLoading(true));

    const prompt = text;
    setText("");

    fetchNVDStream(
      prompt,
      (token) => {
        dispatch(appendBotMessage({ chatIndex: activeChatIndex, text: token }));
      },
      () => {
        dispatch(setLoading(false));
      },
      (error) => {
        console.error("Streaming Error:", error);
        dispatch(appendBotMessage({ chatIndex: activeChatIndex, text: "\n[Failed to fetch response]" }));
        dispatch(setLoading(false));
      }
    );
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
    <VStack p={4} spacing={2} align="center" bg="#f9fafb" width="100%">
      <input type="file" ref={fileRef} onChange={handleFile} style={{ display: "none" }} />

      <Box
        bg="#FFFFFF"
        borderRadius="3xl"
        width="100%"
        maxW="760px"
        mx="auto"
        p={4}
        border="1px"
        borderColor="gray"
      >
        {/* Input Field */}
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendText()}
          placeholder="Ask Scirex..."
          bg="#FFFFFF"
          color="#4b5563"
          border="none"
          borderRadius="md"
          h="50px"
          mb={3}
          fontFamily="Poppins"
          _focus={{ boxShadow: "none" }}
          _placeholder={{ color: "#4b5563" }}
        />

        {/* Button Row */}
        <HStack spacing={3} justify="space-between" width="100%">
          {/* Left: Add + Option Buttons */}
          <HStack spacing={2}>
            <Avatar
              size="md"
              bg="#FFFFFF"
              color="#4b5563"
              onClick={() => fileRef.current?.click()}
              icon={<AddIcon />}
              _hover={{ color: "#4b5563", bg: "#f9fafb", boxShadow: "2px white" }}
            />
            <Button
              size="md"
              bg="#FFFFFF"
              borderRadius="full"
              fontFamily="Poppins"
              variant="ghost"
              color="#2d5f7f"
              _hover={{ color: "#2d5f7f", bg: "#f9fafb" }}
            >
              Deep Research
            </Button>
            <Button
              size="md"
              bg="#FFFFFF"
              borderRadius="full"
              fontFamily="Poppins"
              variant="ghost"
              color="#2d5f7f"
              _hover={{ color: "#2d5f7f", bg: "#f9fafb" }}
            >
              Canvas
            </Button>
            <Button
              size="md"
              bg="#FFFFFF"
              borderRadius="full"
              fontFamily="Poppins"
              variant="ghost"
              color="#2d5f7f"
              _hover={{ color: "#2d5f7f", bg: "#f9fafb" }}
            >
              Image
            </Button>
          </HStack>

          {/* Right: Send Button */}
          <Avatar
            size="md"
            bg={text.trim() ? "#2d5f7f" : "#FFFFFF"}
            color={text.trim() ? "white" : "#4b5563"}
            onClick={sendText}
            icon={<ArrowForwardIcon />}
            _hover={{
              color: text.trim() ? "white" : "#2d5f7f",
              bg: text.trim() ? "#2d5f7f" : "#f9fafb",
              boxShadow: "2px white"
            }}
          />
        </HStack>
      </Box>

      <Text fontFamily="Poppins" color="#4b5563 " fontSize="md">AI can make mistakes.</Text>
    </VStack>
  );
}
