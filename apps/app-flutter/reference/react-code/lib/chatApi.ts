
import { Message, Chat } from '@/types';

// Simulate a database read
const messages: Record<string, Message[]> = {};
const chats: Chat[] = [];

// Simulate API latency
const LATENCY = 500;

export const getChats = (): Promise<Chat[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      // Sort chats to show the one with the most recent message first
      const sortedChats = [...chats].sort((a, b) => {
        const lastMessageA = messages[a.chatId]?.[messages[a.chatId]?.length - 1];
        const lastMessageB = messages[b.chatId]?.[messages[b.chatId]?.length - 1];
        if (lastMessageA && lastMessageB) {
          // A simple timestamp comparison, in a real app, use Date objects
          return lastMessageB.timestamp.localeCompare(lastMessageA.timestamp);
        }
        return 0;
      });
      resolve(sortedChats);
    }, LATENCY);
  });
};

export const getMessages = (chatId: string): Promise<Message[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(messages[chatId] || []);
    }, LATENCY);
  });
};

export const sendMessage = (chatId: string, text: string, userId: string): Promise<Message> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newMsg: Message = {
        id: `msg${Date.now()}`,
        text: text,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        senderId: userId,
      };

      if (!messages[chatId]) {
        messages[chatId] = [];
      }
      messages[chatId].push(newMsg);

      // Update last message in the chat list
      const chatIndex = chats.findIndex(c => c.chatId === chatId);
      if (chatIndex !== -1) {
        chats[chatIndex].lastMessage = `Você: ${text}`;
        chats[chatIndex].timestamp = newMsg.timestamp;
      }

      resolve(newMsg);
    }, LATENCY);
  });
};
