// app/page.tsx

"use client";
import { Box, Flex } from "@chakra-ui/react";
import Sidebar from "@/components/Sidebar";
import ChatHeader from "@/components/ChatHeader";
import ChatMessages from "@/components/ChatMessages";
import ChatInput from "@/components/ChatInput";
import ClientThemeProvider from "@/components/ClientThemeProvider";
import { Provider } from "react-redux";
import { store } from "@/store";

export default function HomePage() {
  return (
    <Provider store={store}>
      <ClientThemeProvider>
        <Flex height="100vh" overflow="hidden">
          <Sidebar />
          <Flex direction="column" flex="1" height="100%" overflow="hidden">
            <ChatHeader />
            <ChatMessages />
            <ChatInput />
          </Flex>
        </Flex>
      </ClientThemeProvider>
    </Provider>
  );
}
