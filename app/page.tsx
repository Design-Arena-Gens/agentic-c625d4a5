'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send,
  Smile,
  Paperclip,
  MoreVertical,
  Search,
  Menu,
  Phone,
  Video,
  Image as ImageIcon,
  Mic,
  ArrowLeft
} from 'lucide-react'
import { format, isToday, isYesterday } from 'date-fns'

interface Message {
  id: string
  text: string
  sender: 'user' | 'contact'
  timestamp: Date
  status?: 'sent' | 'delivered' | 'read'
}

interface Contact {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: Date
  unread: number
  online: boolean
}

export default function MessageApp() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hey! How are you doing?',
      sender: 'contact',
      timestamp: new Date(Date.now() - 3600000),
      status: 'read'
    },
    {
      id: '2',
      text: 'I\'m doing great! Just working on some exciting projects.',
      sender: 'user',
      timestamp: new Date(Date.now() - 3500000),
      status: 'read'
    },
    {
      id: '3',
      text: 'That sounds amazing! Tell me more about it.',
      sender: 'contact',
      timestamp: new Date(Date.now() - 3400000),
      status: 'read'
    },
    {
      id: '4',
      text: 'It\'s a modern messaging app with a sleek design and smooth animations!',
      sender: 'user',
      timestamp: new Date(Date.now() - 3300000),
      status: 'read'
    },
  ])

  const [contacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: '👩‍💼',
      lastMessage: 'That sounds amazing! Tell me more...',
      timestamp: new Date(Date.now() - 3400000),
      unread: 0,
      online: true
    },
    {
      id: '2',
      name: 'Mike Chen',
      avatar: '👨‍💻',
      lastMessage: 'See you tomorrow!',
      timestamp: new Date(Date.now() - 7200000),
      unread: 2,
      online: true
    },
    {
      id: '3',
      name: 'Emily Davis',
      avatar: '👩‍🎨',
      lastMessage: 'Thanks for your help!',
      timestamp: new Date(Date.now() - 86400000),
      unread: 0,
      online: false
    },
    {
      id: '4',
      name: 'Alex Martinez',
      avatar: '👨‍🔬',
      lastMessage: 'Got it, thanks!',
      timestamp: new Date(Date.now() - 172800000),
      unread: 1,
      online: false
    },
  ])

  const [inputMessage, setInputMessage] = useState('')
  const [selectedContact, setSelectedContact] = useState(contacts[0])
  const [showContactList, setShowContactList] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputMessage,
        sender: 'user',
        timestamp: new Date(),
        status: 'sent'
      }
      setMessages([...messages, newMessage])
      setInputMessage('')

      // Simulate response after 2 seconds
      setTimeout(() => {
        const responseMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: 'Thanks for your message! 😊',
          sender: 'contact',
          timestamp: new Date(),
          status: 'delivered'
        }
        setMessages(prev => [...prev, responseMessage])
      }, 2000)
    }
  }

  const formatMessageTime = (date: Date) => {
    if (isToday(date)) {
      return format(date, 'HH:mm')
    } else if (isYesterday(date)) {
      return 'Yesterday'
    } else {
      return format(date, 'MMM dd')
    }
  }

  return (
    <div className="h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex overflow-hidden">
      {/* Contacts Sidebar */}
      <motion.div
        className={`${showContactList ? 'absolute' : 'hidden'} md:relative md:block w-full md:w-80 lg:w-96 bg-slate-800/50 backdrop-blur-xl border-r border-white/10 flex flex-col z-20`}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-white">Messages</h1>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full bg-slate-700/50 text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Contacts List */}
        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <motion.div
              key={contact.id}
              className={`p-4 border-b border-white/5 cursor-pointer transition-all ${
                selectedContact.id === contact.id ? 'bg-primary-600/20' : 'hover:bg-white/5'
              }`}
              onClick={() => {
                setSelectedContact(contact)
                setShowContactList(false)
              }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-purple-600 flex items-center justify-center text-2xl">
                    {contact.avatar}
                  </div>
                  {contact.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-white truncate">{contact.name}</h3>
                    <span className="text-xs text-gray-400">{formatMessageTime(contact.timestamp)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400 truncate">{contact.lastMessage}</p>
                    {contact.unread > 0 && (
                      <span className="ml-2 px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">
                        {contact.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <motion.div
          className="bg-slate-800/50 backdrop-blur-xl border-b border-white/10 p-4"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
                onClick={() => setShowContactList(!showContactList)}
              >
                {showContactList ? <ArrowLeft className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
              </button>
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-purple-600 flex items-center justify-center text-xl">
                  {selectedContact.avatar}
                </div>
                {selectedContact.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800"></div>
                )}
              </div>
              <div>
                <h2 className="font-semibold text-white">{selectedContact.name}</h2>
                <p className="text-xs text-gray-400">{selectedContact.online ? 'Online' : 'Offline'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <Phone className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <Video className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <MoreVertical className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div
                  className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-br-sm'
                      : 'bg-slate-700/50 text-white rounded-bl-sm'
                  }`}
                >
                  <p className="break-words">{message.text}</p>
                  <div className="flex items-center justify-end mt-1 space-x-1">
                    <span className="text-xs opacity-70">{formatMessageTime(message.timestamp)}</span>
                    {message.sender === 'user' && (
                      <span className="text-xs">
                        {message.status === 'sent' && '✓'}
                        {message.status === 'delivered' && '✓✓'}
                        {message.status === 'read' && '✓✓'}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <motion.div
          className="bg-slate-800/50 backdrop-blur-xl border-t border-white/10 p-4"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Smile className="w-6 h-6 text-gray-400" />
            </button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Paperclip className="w-6 h-6 text-gray-400" />
            </button>

            <div className="flex-1 relative">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className="w-full bg-slate-700/50 text-white placeholder-gray-400 px-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {inputMessage.trim() ? (
              <motion.button
                onClick={handleSendMessage}
                className="p-3 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all hover:shadow-lg hover:shadow-primary-500/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send className="w-5 h-5 text-white" />
              </motion.button>
            ) : (
              <button className="p-3 hover:bg-white/10 rounded-full transition-colors">
                <Mic className="w-5 h-5 text-gray-400" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
