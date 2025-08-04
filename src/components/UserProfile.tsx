
// components/UserProfile.tsx

import {
  Avatar,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverCloseButton,
  PopoverArrow,
  PopoverBody,
  Box,
  Text,
  Stack,
  Button,
  Divider,
  IconButton,
} from "@chakra-ui/react";
import { FiLogOut, FiCamera } from "react-icons/fi";
import { AddIcon } from "@chakra-ui/icons";

export default function UserProfile({
  name = "Name",
  email = "User@gmail.com",
  avatarUrl,
}: {
  name?: string;
  email?: string;
  avatarUrl?: string;
}) {
  return (
    <Popover placement="bottom-end" isLazy>
      <PopoverTrigger>
        <Avatar size="sm" name={name} src={avatarUrl} bg="#1a7283" color="white" cursor="pointer" />
      </PopoverTrigger>
            
        <PopoverContent
            bg="#2d2d30"
            color="white"
            borderRadius="2xl"
            boxShadow="lg"
            mt={2}
            width="400px"
            border="2px"
            borderColor="#282a2c"
            _focusVisible={{
                boxShadow: "none",
                outline: "none",
            }}
        >
    
        {/* Popover close button */}
    <PopoverCloseButton position="absolute" top="2" right="2" color="white" />
        
        {/* <PopoverArrow bg="gray.800" /> */}
        <PopoverBody textAlign="center" py={4} px={3}>
          <Text fontSize="md" mb={4}>
            {email}
          </Text>

          <Box position="relative" mb={3} mx="auto" width="fit-content">
            <Avatar size="md" name={name} src={avatarUrl} bg="#1a7283" color="white" />
            <IconButton
              aria-label="Upload photo"
              icon={<FiCamera />}
              size="xs"
              isRound
              position="absolute"
              bottom="0"
              right="0"
              bg="gray.600"
              color="white"
              _hover={{ bg: "gray.500" }}
            />
          </Box>

          <Text fontSize="lg" fontWeight="semibold" mb={3}>
            Hi, {name.split(" ")[0]}!
          </Text>

          <Stack spacing={2} mb={3}>
            <Box>
            <Button size="md"  variant="outline" borderRadius="2xl" color="#1a7283" _hover={{ bg: "#3b3b3d" }}>
              Manage your Account
            </Button>
            </Box >
            </Stack>
            <Stack direction="row" justify="center" spacing={4} fontSize="xs" color="black" mb={3}>
            <Box >
            <Button size="md" w="150px" variant="ghost" borderRadius="lg" roundedLeft="3xl" color="white" mr={0.5} bg="#202123" leftIcon={<AddIcon />}>
              Add Account
            </Button>
            <Button w="150px"size="md" variant="ghost" roundedRight="3xl" color="white" bg="#202123"  leftIcon={<FiLogOut />}>
              Sign out
            </Button>
            </Box>
          </Stack>
          
{/* 
          <Divider borderColor="gray.600" mb={2} /> */}

          <Stack direction="row" justify="center" spacing={4} fontSize="xs" color="gray.400">
            <Text as="button" _hover={{ textDecoration: "underline" }} fontFamily="Poppins" >
              Privacy Policy
            </Text>
            <Text>.</Text>
            <Text as="button" _hover={{ textDecoration: "underline" }} fontFamily="Poppins" >
              Terms of Service
            </Text>
          </Stack>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}
