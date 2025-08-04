
// app/page.tsx

"use client";
import { Flex } from "@chakra-ui/react";
import Sidebar from "@/components/Sidebar";
import ChatHeader from "@/components/ChatHeader";
import ChatMessages from "@/components/ChatMessages";
import ChatInput from "@/components/ChatInput";

export default function Page() {
  return (
    <Flex height="100vh" bg="#25252bff">
      <Sidebar />
      <Flex flex="1" direction="column">
        <ChatHeader />
        <ChatMessages />
        <ChatInput />
      </Flex>
    </Flex>
  );
}
