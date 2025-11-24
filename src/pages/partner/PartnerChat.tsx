
import { useState, useRef, useEffect, FormEvent } from 'react';
import { Search, Pin, BellOff, MoreVertical, Send, Paperclip, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { getChats, getMessages, sendMessage } from '@/lib/chatApi';
import { Chat, Message } from '@/types';
import { PARTNER_USER } from '@/data/mock';

const PartnerChat = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoadingChats, setIsLoadingChats] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const selectedChat = chats.find(c => c.chatId === selectedChatId);

  useEffect(() => {
    const fetchChats = async () => {
      setIsLoadingChats(true);
      const fetchedChats = await getChats();
      setChats(fetchedChats);
      if (fetchedChats.length > 0) {
        setSelectedChatId(fetchedChats[0].chatId);
      }
      setIsLoadingChats(false);
    };
    fetchChats();
  }, []);

  useEffect(() => {
    if (!selectedChatId) return;

    const fetchMessages = async () => {
      setIsLoadingMessages(true);
      setMessages([]);
      const fetchedMessages = await getMessages(selectedChatId);
      setMessages(fetchedMessages);
      setIsLoadingMessages(false);
    };

    fetchMessages();
  }, [selectedChatId]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !selectedChat || isSending) return;

    setIsSending(true);
    const sentMessage = await sendMessage(selectedChat.chatId, newMessage);
    setMessages(prevMessages => [...prevMessages, sentMessage]);
    setNewMessage('');
    setIsSending(false);

    // Update the chat list on the sidebar
    setChats(prevChats => {
      const updatedChats = prevChats.map(chat =>
        chat.chatId === selectedChat.chatId
          ? { ...chat, lastMessage: `Você: ${newMessage}`, timestamp: sentMessage.timestamp }
          : chat
      );
      // Move the updated chat to the top
      const currentChat = updatedChats.find(c => c.chatId === selectedChat.chatId);
      const otherChats = updatedChats.filter(c => c.chatId !== selectedChat.chatId);
      return currentChat ? [currentChat, ...otherChats] : otherChats;
    });
  };
  
  const handleSelectChat = (chatId: string) => {
    if (isLoadingMessages) return; // Prevent switching chat while messages are loading
    setSelectedChatId(chatId);
  }

  return (
    <div className="h-screen-minus-header flex border-t border-border">
      {/* Sidebar */}
      <aside className="w-full md:w-80 lg:w-96 border-r border-border flex flex-col bg-zinc-950/50">
        <div className="p-4 border-b border-border">
          <h2 className="text-2xl font-bold">Mensagens</h2>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
            <Input placeholder="Pesquisar conversas..." className="pl-10 bg-zinc-900 border-zinc-800 focus:border-primary" />
          </div>
        </div>

        <ScrollArea className="flex-1">
          {isLoadingChats ? (
             <div className="flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          ) : (
            chats.map((chat) => {
              const isSelected = chat.chatId === selectedChatId;
              return (
                <div
                  key={chat.chatId}
                  onClick={() => handleSelectChat(chat.chatId)}
                  className={cn(
                    'flex items-start gap-4 p-4 cursor-pointer border-b border-zinc-900 transition-colors',
                    isSelected ? 'bg-zinc-900' : 'hover:bg-zinc-900/50',
                    isLoadingMessages && isSelected && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <Avatar className="w-12 h-12 border-2 border-transparent">
                    <AvatarImage src={chat.customerAvatar} />
                    <AvatarFallback>{chat.customerName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold truncate text-white">{chat.customerName}</h3>
                      <span className="text-xs text-zinc-500 flex-shrink-0">{chat.timestamp}</span>
                    </div>
                    <div className="flex justify-between items-start mt-1">
                      <p className="text-sm text-zinc-400 truncate whitespace-nowrap">
                        {chat.lastMessage}
                      </p>
                      <div className="flex items-center gap-2 ml-2">
                        {chat.isPinned && <Pin size={14} className="text-zinc-500" />}
                        {chat.isMuted && <BellOff size={14} className="text-zinc-500" />}
                        {chat.unreadCount > 0 && (
                          <span className="w-5 h-5 bg-primary text-white text-xs font-bold flex items-center justify-center rounded-full">
                            {chat.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </ScrollArea>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-background">
        {selectedChat ? (
          <>
            <header className="flex items-center p-3 border-b border-border bg-zinc-950/50">
              <Avatar className="w-10 h-10">
                <AvatarImage src={selectedChat.customerAvatar} />
                <AvatarFallback>{selectedChat.customerName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4">
                <h3 className="font-bold text-lg text-white">{selectedChat.customerName}</h3>
                <p className="text-xs text-emerald-400">Online</p>
              </div>
              <div className="ml-auto">
                <Button variant="ghost" size="icon">
                  <MoreVertical className="text-zinc-400" />
                </Button>
              </div>
            </header>

            <ScrollArea className="flex-1 p-6" ref={scrollAreaRef as any}>
               {isLoadingMessages ? (
                <div className="flex justify-center items-center h-full">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
               ) : (
                <div className="space-y-6">
                  {messages.map((msg) => {
                    const isPartnerMessage = msg.senderId === PARTNER_USER.id;
                    return (
                      <div key={msg.id} className={cn('flex', isPartnerMessage ? 'justify-end' : 'justify-start')}>
                          <div className={cn(
                              'flex items-end max-w-lg gap-2',
                              isPartnerMessage && 'flex-row-reverse'
                          )}>
                              <Avatar className="w-8 h-8">
                                  <AvatarImage src={isPartnerMessage ? PARTNER_USER.avatar : selectedChat.customerAvatar} />
                                  <AvatarFallback>{isPartnerMessage ? PARTNER_USER.name.charAt(0) : selectedChat.customerName.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className={cn(
                                  'px-4 py-3 rounded-2xl',
                                  isPartnerMessage
                                  ? 'bg-primary text-white rounded-br-none'
                                  : 'bg-zinc-800 text-zinc-200 rounded-bl-none'
                              )}>
                                  <p className="text-sm">{msg.text}</p>
                              </div>
                          </div>
                      </div>
                    );
                  })}
                </div>
               )}
            </ScrollArea>

            <footer className="p-4 border-t border-border bg-zinc-950/50">
              <form onSubmit={handleSendMessage} className="relative">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Digite uma mensagem..."
                  className="pr-24 bg-zinc-900 border-zinc-800 focus:border-primary h-12 rounded-full"
                  disabled={isSending}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <Button type="button" variant="ghost" size="icon">
                        <Paperclip className="text-zinc-400" />
                    </Button>
                    <Button type="submit" size="icon" className="rounded-full w-9 h-9" disabled={isSending}>
                       {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="w-5 h-5" />}
                    </Button>
                </div>
              </form>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-center p-4">
            {isLoadingChats ? (
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            ) : (
              <div>
                <h2 className="text-2xl font-bold">Nenhuma conversa selecionada</h2>
                <p className="text-zinc-500 mt-2">Escolha uma conversa na barra lateral para começar.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default PartnerChat;
