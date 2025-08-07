
// components/Sidebar.tsx

"use client";
import {
  VStack,
  Box,
  Button,
  IconButton,
  HStack,
  Spacer,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  Input,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@chakra-ui/react";
import {
  FiMenu,
  FiMessageSquare,
  FiMoreVertical,
  FiSettings,
  FiSearch,
} from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import {
  newChat,
  loadChat,
  deleteChat,
  renameChat,
} from "@/store/chatSlice";
import { toggleTheme, openHelp, openFeedback } from "@/store/sidebarSlice";
import { useState } from "react";
import { useDisclosure } from "@chakra-ui/react";

export default function Sidebar() {
  const { titles, activeChatIndex } = useSelector((state: RootState) => state.chat);
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [renameIndex, setRenameIndex] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();

  const sidebarWidth = isHovered ? "250px" : "80px";
  const iconColor = isHovered ? "#2d5f8a" : "#4b5563";

  const handleRename = () => {
    if (renameIndex !== null && newTitle.trim() !== "") {
      dispatch(renameChat({ index: renameIndex, newTitle }));
    }
    onClose();
    setNewTitle("");
    setRenameIndex(null);
  };

  return (
    <>
      <VStack
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        width={sidebarWidth}
        bg="#F5F5F5"
        color="white"
        p={3}
        spacing={4}
        align="stretch"
        fontFamily="Poppins"
        transition="width 0.3s ease"
        height="100vh"
        justify="space-between"
        
        
      >
        {/* Top icons */}
        <HStack justify="space-between" px={1}>
          <IconButton
  aria-label="Menu"
  icon={<FiMenu size={20} />}  // <-- Force icon size
  variant="ghost"
  size="lg"
  rounded="full"
  color={iconColor}
  _hover={{ bg: "#fafafa" }}
/>

          {isHovered && (
            <IconButton
              aria-label="Search"
              icon={<FiSearch />}
              variant="ghost"
              size="lg"
              rounded="full"
              color={iconColor}
              _hover={{ bg: "#fafafa" }}
            />
          )}
        </HStack>

        {/* New Chat button */}
        <Box flex="1" overflow="hidden">
         <Button
  w="full"
  bg="#fafafa"
  color={iconColor}
  _hover={{ bg: "#fafafa" }}
  onClick={() => dispatch(newChat())}
  fontSize="lg"
  px={isHovered ? 4 : 5}
  whiteSpace="nowrap"
  overflow="hidden"
  textOverflow="ellipsis"
  mb={2}
  justifyContent={isHovered ? "center" : "flex-start"}
  leftIcon={!isHovered ? <FiMessageSquare size={20} /> : undefined}  // <-- Fixed size
>
  {isHovered ? "+ New Chat" : ""}
</Button>

            

          {/* Chat list */}
          {isHovered && (
            <Box flex="1" overflowY="auto">
              {titles.map((title, i) => {
                const isActive = i === activeChatIndex;
                return (
                  <HStack
                    key={i}
                    spacing={1}
                    align="center"
                    p={1}
                    bg={isActive ? "#d7e5ef" : "transparent"}
                    borderRadius="3xl"
                    _hover={isActive ? {} : { bg: "#e5e5e5" }}
                  >
                    <Box
                      flex="1"
                      p={2}
                      cursor="pointer"
                      color="#3b3b3d"
                      onClick={() => dispatch(loadChat(i))}
                      borderRadius="3xl"
                      whiteSpace="nowrap"
                      overflow="hidden"
                      textOverflow="ellipsis"
                      fontSize="sm"
                    >
                      {title}
                    </Box>
                    <Popover placement="right">
                      <PopoverTrigger>
                        <IconButton
                          aria-label="More"
                          icon={<FiMoreVertical />}
                          size="xs"
                          variant="ghost"
                          color="#2d5f8a"
                          _hover={{ bg: "transparent" }}
                        />
                      </PopoverTrigger>
                      <PopoverContent bg="#3b3b3d" border="none" color="white">
                        <PopoverBody p={1}>
                          <Button
                            size="sm"
                            variant="ghost"
                            justifyContent="flex-start"
                            _hover={{ bg: "#3b3b3d" }}
                            w="full"
                            mb={1}
                            onClick={() => {
                              setRenameIndex(i);
                              setNewTitle(title);
                              onOpen();
                            }}
                          >
                            Rename
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            justifyContent="flex-start"
                            _hover={{ bg: "#3b3b3d" }}
                            w="full"
                            onClick={() => dispatch(deleteChat(i))}
                          >
                            Delete
                          </Button>
                        </PopoverBody>
                      </PopoverContent>
                    </Popover>
                  </HStack>
                );
              })}
            </Box>
          )}
        </Box>

        {/* Settings & Help */}
        <Box display="flex" justifyContent="center" mb={2}>
          <Popover placement="right-start" isLazy>
            <PopoverTrigger>
             <Button
              variant="ghost"
              size="xs"
              leftIcon={<FiSettings size={20} color={iconColor} />}  // <-- Fixed size
              color={iconColor}
              _hover={{ bg: "#fafafa" }}
              w="full"
              justifyContent={isHovered ? "flex-start" : "center"}
              px={isHovered ? 3 : 0}
              fontSize="sm"
            >
              {isHovered && "Settings & Help"}
            </Button>

               
            </PopoverTrigger>
            <PopoverContent bg="#FFFFFF" border="none" width={isHovered ? "200px" : "auto"}>
              <PopoverBody display="flex" flexDirection="column" p={2}>
                <Button size="sm" variant="ghost" justifyContent="flex-start" color="#4b5563" _hover={{ bg: "#4b5563" }} mb={1} onClick={() => dispatch(toggleTheme())}>Theme</Button>
                <Button size="sm" variant="ghost" justifyContent="flex-start" color="#4b5563" _hover={{ bg: "#4b5563" }} mb={1} onClick={() => dispatch(openFeedback())}>Send Feedback</Button>
                <Button size="sm" variant="ghost" justifyContent="flex-start" color="#4b5563" _hover={{ bg: "#4b5563" }} onClick={() => dispatch(openHelp())}>Help</Button>
              </PopoverBody>
            </PopoverContent>
          </Popover>
        </Box>
      </VStack>

      {/* Rename Chat Modal */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent bg="#2d2d30" color="white">
          <ModalHeader>Rename Chat</ModalHeader>
          <ModalBody>
            <Input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter new chat title"
              bg="#1e1e1e"
              color="white"
            />
          </ModalBody>
          <ModalFooter>
            <Button mr={3} onClick={onClose}>Cancel</Button>
            <Button colorScheme="blue" onClick={handleRename}>Rename</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
