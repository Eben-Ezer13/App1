import React, { useState } from 'react';
import { Search, Send, Phone, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

export const Messages: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>('1');
  const [messageText, setMessageText] = useState('');

  const mockConversations = [
    {
      id: '1',
      user: { name: 'Ahmed Kone', avatar: 'AK' },
      lastMessage: 'Parfait, on se retrouve à 15h devant la fac ?',
      lastMessageAt: '2024-01-15T14:30:00Z',
      unread: 2
    },
    {
      id: '2',
      user: { name: 'Fatou Diallo', avatar: 'FD' },
      lastMessage: 'Le MacBook est toujours disponible ?',
      lastMessageAt: '2024-01-15T13:15:00Z',
      unread: 0
    },
    {
      id: '3',
      user: { name: 'Ibrahim Traore', avatar: 'IT' },
      lastMessage: 'Merci beaucoup pour l\'échange !',
      lastMessageAt: '2024-01-15T10:45:00Z',
      unread: 0
    }
  ];

  const mockMessages = [
    {
      id: '1',
      senderId: '2',
      content: 'Salut ! Je suis intéressé par ton échange DH -> FCFA',
      timestamp: '2024-01-15T13:00:00Z'
    },
    {
      id: '2',
      senderId: 'me',
      content: 'Salut Ahmed ! Oui, j\'ai 1000 DH à échanger. Quel taux tu proposes ?',
      timestamp: '2024-01-15T13:05:00Z'
    },
    {
      id: '3',
      senderId: '2',
      content: 'Je peux faire du 52.3, ça te va ?',
      timestamp: '2024-01-15T13:10:00Z'
    },
    {
      id: '4',
      senderId: 'me',
      content: 'C\'est parfait ! On peut se rencontrer aujourd\'hui ?',
      timestamp: '2024-01-15T13:15:00Z'
    },
    {
      id: '5',
      senderId: '2',
      content: 'Parfait, on se retrouve à 15h devant la fac ?',
      timestamp: '2024-01-15T14:30:00Z'
    }
  ];

  const selectedConv = mockConversations.find(c => c.id === selectedConversation);

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log('Sending message:', messageText);
      setMessageText('');
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex h-full">
        {/* Conversations List */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-xl font-semibold text-gray-900 mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Rechercher une conversation..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {mockConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                  selectedConversation === conversation.id ? 'bg-blue-50 border-blue-200' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {conversation.user.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900 truncate">
                        {conversation.user.name}
                      </h3>
                      {conversation.unread > 0 && (
                        <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1 min-w-[1.25rem] h-5 flex items-center justify-center">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 truncate mt-1">
                      {conversation.lastMessage}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Il y a 2h
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConv ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {selectedConv.user.avatar}
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-900">
                        {selectedConv.user.name}
                      </h2>
                      <p className="text-sm text-green-600">En ligne</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {mockMessages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl ${
                        message.senderId === 'me'
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.senderId === 'me' ? 'text-blue-100' : 'text-gray-500'
                        }`}
                      >
                        13:15
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Tapez votre message..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center space-y-3">
                <div className="text-4xl">💬</div>
                <h3 className="text-lg font-medium">Sélectionnez une conversation</h3>
                <p>Choisissez une conversation pour commencer à discuter</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};