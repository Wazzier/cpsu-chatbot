import React, { useState, useRef, useEffect, useCallback, memo } from "react";
import { Link } from "react-router-dom";

const MAX_MESSAGE_WIDTH = "min(400px, 90vw)";
const SUGGESTIONS_WIDTH = "min(700px, 90vw)";
const MAX_GUEST_MESSAGES = 5;
const SIDEBAR_WIDTH_MOBILE = 'w-72';
const SIDEBAR_WIDTH_DESKTOP = 'lg:w-80';
const BREAKPOINT_LG = 1024;
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Add AbortController for request cancellation
let abortController = null;

const LoadingSpinner = memo(() => (
  <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 z-50">
    <div className="text-center">
      <div className="flex space-x-2 mb-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="w-4 h-4 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] rounded-full animate-bounce" style={{ animationDelay: `${i * 200}ms` }} />
        ))}
      </div>
    </div>
  </div>
));

const InteractiveChatBot = memo(({ isTyping = false }) => {
  const botRef = useRef(null);

  useEffect(() => {
    if (isTyping && botRef.current) {
      botRef.current.classList.add('isTalking');
    } else if (botRef.current) {
      botRef.current.classList.remove('isTalking');
    }
  }, [isTyping]);

  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <div ref={botRef} className="relative">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] flex items-center justify-center">
          <div className="w-6 h-6 flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
        {isTyping && (
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-[#3eb489] rounded-full animate-bounce" style={{ animationDelay: `${i * 150}ms` }}></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

const SidebarToggleIcon = memo(({ isOpen, onClick, className = "" }) => (
  <button 
    onClick={onClick} 
    className={`p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3eb489] focus:ring-opacity-50 ${className}`} 
    aria-label={isOpen ? "Close sidebar" : "Open sidebar"} 
    aria-expanded={isOpen}
  >
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      {isOpen ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  </button>
));

const ChatHistoryItem = memo(({ chat, isActive, onClick }) => (
  <button 
    onClick={onClick} 
    className={`w-full text-left p-3 rounded-xl transition-all duration-200 group ${
      isActive 
        ? 'bg-gradient-to-r from-[#3eb489]/10 to-[#2d8b6d]/10 border-l-4 border-[#3eb489]' 
        : 'hover:bg-gray-50 border-l-4 border-transparent hover:border-gray-200'
    }`} 
    title={chat.title}
  >
    <div className="flex items-start space-x-3">
      <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
        isActive ? 'bg-[#3eb489] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
      }`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${isActive ? 'text-[#2d8b6d]' : 'text-gray-700'}`}>
          {chat.title}
        </p>
        <p className="text-xs text-gray-500 truncate">{chat.date}</p>
      </div>
    </div>
  </button>
));

const SettingsButton = memo(({ onClick, label, icon, variant = "default" }) => {
  const baseClasses = "w-full flex items-center p-3 rounded-xl transition-all duration-200";
  const variants = {
    default: "text-gray-700 hover:bg-gray-50 hover:text-[#3eb489]",
    primary: "bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] text-white hover:shadow-lg hover:-translate-y-0.5"
  };
  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]} group`}>
      {icon && (
        <span className={`mr-3 transition-transform duration-200 group-hover:scale-110 ${
          variant === "primary" ? "text-white" : "text-gray-500 group-hover:text-[#3eb489]"
        }`}>
          {icon}
        </span>
      )}
      <span className="font-medium">{label}</span>
    </button>
  );
});

const SuggestionCard = memo(({ question, onClick, disabled }) => (
  <button 
    onClick={onClick} 
    disabled={disabled}
    className="text-left p-4 rounded-xl bg-white border border-gray-200 hover:border-[#3eb489]/30 hover:shadow-md hover:shadow-[#3eb489]/10 transition-all duration-300 hover:-translate-y-1 group" 
    aria-label={`Ask: ${question}`}
  >
    <div className="flex items-start space-x-3">
      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#3eb489]/10 to-[#2d8b6d]/10 flex items-center justify-center group-hover:from-[#3eb489]/20 group-hover:to-[#2d8b6d]/20">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#3eb489]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-700 font-medium group-hover:text-[#2d8b6d]">{question}</p>
      </div>
    </div>
  </button>
));

const DocumentStatusIndicator = memo(({ hasDocument, chunks, embeddings, hasMeaningfulText = true }) => (
  <div className="mb-4">
    <div className="flex items-center">
      <div className={`w-3 h-3 rounded-full mr-2 ${
        hasDocument ? (hasMeaningfulText ? 'bg-green-500' : 'bg-yellow-500') : 'bg-red-500'
      }`}></div>
      <span className="text-sm font-medium">
        {hasDocument ? (hasMeaningfulText ? 'Document loaded ✓' : 'Document loaded (check quality)') : 'No document loaded'}
      </span>
    </div>
    {hasDocument && (
      <div className="text-xs text-gray-500 mt-1 ml-5">
        {chunks} chunks
        {!hasMeaningfulText && <span className="text-yellow-600 ml-2">⚠️ Low quality text</span>}
      </div>
    )}
  </div>
));

// Main Chat Component
const Chat = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < BREAKPOINT_LG);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= BREAKPOINT_LG);
  const [userMessage, setUserMessage] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [botResponding, setBotResponding] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [suggestionsVisible, setSuggestionsVisible] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [loginPromptShown, setLoginPromptShown] = useState(false);
  const [conversationEnded, setConversationEnded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasDocument, setHasDocument] = useState(false);
  const [checkingDocument, setCheckingDocument] = useState(true);
  const [documentStatus, setDocumentStatus] = useState({ loaded: false, chunks: 0 });
  const [documentQuality, setDocumentQuality] = useState('unknown');

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);
  const loginPromptRef = useRef(null);
  const sidebarRef = useRef(null);

  const checkDocumentStatus = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/document-status`);
      if (response.ok) {
        const data = await response.json();
        
        const documentIsLoaded = data.ready || (data.chunks && data.chunks > 0);
        setHasDocument(documentIsLoaded);
        
        setDocumentStatus({
          loaded: documentIsLoaded,
          chunks: data.chunks || 0
        });
        
        if (data.chunks > 0) {
          if (data.chunks >= 5) {
            setDocumentQuality('good');
          } else if (data.chunks > 0) {
            setDocumentQuality('poor');
          }
        } else {
          setDocumentQuality('unknown');
        }
      } else {
        setHasDocument(false);
        setDocumentQuality('unknown');
      }
    } catch (error) {
      console.error("Failed to check document status:", error);
      setHasDocument(false);
      setDocumentQuality('unknown');
    } finally {
      setCheckingDocument(false);
    }
  }, []);

  const getGreeting = useCallback(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ 
        behavior: "smooth", 
        block: "end" 
      });
    }, 100);
  }, []);

  const endConversation = useCallback(() => {
    setConversationEnded(true);
    setChatLog(prev => [...prev, { 
      user: false, 
      message: "Conversation ended. Please log in to save your progress and continue chatting.", 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }]);
    scrollToBottom();
  }, [scrollToBottom]);

  const getBotResponse = useCallback(async (message, requestId) => {
    // Cancel previous request if it exists
    if (abortController) {
      abortController.abort();
    }
    
    // Create new AbortController
    abortController = new AbortController();
    
    try {
      console.log(`[Request ${requestId}] Getting bot response for:`, message);
      
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ message }),
        signal: abortController.signal
      });

      console.log(`[Request ${requestId}] Response status:`, response.status);
      
      if (!response.ok) {
        if (response.status === 503 || response.status === 404) {
          throw new Error("NO_DOCUMENT");
        }
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log(`[Request ${requestId}] Response data:`, data);
      
      return data;
      
    } catch (error) {
      if (error.name === 'AbortError') {
        console.log(`[Request ${requestId}] Request aborted`);
        return null;
      }
      console.error(`[Request ${requestId}] API Error:`, error);
      throw error;
    }
  }, []);

  const handleBotResponse = useCallback(async (userMessage) => {
    if (conversationEnded || botResponding) return;
    
    console.log("🚀 START handleBotResponse:", userMessage);
    
    setBotResponding(true);
    setApiError(null);
    
    try {
      // Add typing indicator
      setChatLog(prev => [...prev, { 
        user: false, 
        message: "", 
        typing: true, 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
      
      scrollToBottom();
      
      // Get response with timeout
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Request timeout")), 30000)
      );
      
      const responsePromise = getBotResponse(userMessage, Date.now());
      const data = await Promise.race([responsePromise, timeoutPromise]);
      
      // Remove typing indicator
      setChatLog(prev => prev.filter(msg => !msg.typing));
      
      if (!data) {
        throw new Error("No response received");
      }
      
      if (data.success === false) {
        throw new Error(data.error || "Failed to get response");
      }
      
      const botMessage = data.response || "I couldn't find relevant information.";
      console.log("✅ Bot message received:", botMessage.substring(0, 100));
      
      // Add bot message
      setChatLog(prev => [...prev, { 
        user: false, 
        message: botMessage, 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
      
      scrollToBottom();
      
    } catch (error) {
      console.error("🔥 ERROR in handleBotResponse:", error);
      
      // Remove typing indicator
      setChatLog(prev => prev.filter(msg => !msg.typing));
      
      let errorMsg = "Sorry, I'm having trouble responding right now. Please try again.";
      
      if (error.message === "NO_DOCUMENT") {
        errorMsg = "No document has been uploaded yet. Please upload a document first.";
        setHasDocument(false);
        await checkDocumentStatus();
      } else if (error.message === "Request timeout") {
        errorMsg = "The request timed out. Please try again with a simpler question.";
      } else if (error.message.includes("Server error")) {
        errorMsg = "Server is not responding. Please check if the backend is running.";
      } else {
        setApiError(error.message);
      }
      
      // Add error message
      setChatLog(prev => [...prev, { 
        user: false, 
        message: errorMsg, 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
      
      scrollToBottom();
    } finally {
      setBotResponding(false);
    }
  }, [conversationEnded, botResponding, getBotResponse, scrollToBottom, checkDocumentStatus]);

  useEffect(() => {
    const handleResize = () => {
      const mobileCheck = window.innerWidth < BREAKPOINT_LG;
      setIsMobile(mobileCheck);
      setSidebarOpen(!mobileCheck);
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    // Initial document check
    checkDocumentStatus();
    
    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      // Abort any pending requests on unmount
      if (abortController) {
        abortController.abort();
      }
    };
  }, [checkDocumentStatus]);

  useEffect(() => {
    if (!checkingDocument) {
      inputRef.current?.focus();
      
      const suggestionsTimer = setTimeout(() => {
        if (chatLog.length === 0) setSuggestionsVisible(true);
      }, 800);
      
      return () => clearTimeout(suggestionsTimer);
    }
  }, [checkingDocument, chatLog.length]);

  useEffect(() => {
    if (!checkingDocument) {
      const userMessagesCount = chatLog.filter(msg => msg.user).length;
      
      if (userMessagesCount >= 2 && !loginPromptShown && !showLoginPrompt) {
        setShowLoginPrompt(true);
        setLoginPromptShown(true);
      }
      
      if (userMessagesCount >= MAX_GUEST_MESSAGES && !conversationEnded) {
        endConversation();
      }
    }
  }, [chatLog, loginPromptShown, showLoginPrompt, conversationEnded, checkingDocument, endConversation]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (loginPromptRef.current && !loginPromptRef.current.contains(event.target) && showLoginPrompt) {
        setShowLoginPrompt(false);
      }
      
      if (sidebarRef.current && !sidebarRef.current.contains(event.target) && sidebarOpen && isMobile) {
        const toggleButtons = document.querySelectorAll('button[aria-label*="sidebar"]');
        let clickedOnToggle = false;
        toggleButtons.forEach(button => { 
          if (button.contains(event.target)) clickedOnToggle = true; 
        });
        if (!clickedOnToggle) setSidebarOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showLoginPrompt, sidebarOpen, isMobile]);

  const handleMessageChange = (e) => {
    if (conversationEnded) return;
    setUserMessage(e.target.value);
    setApiError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (conversationEnded || botResponding || !userMessage.trim() || checkingDocument || !hasDocument) {
      return;
    }
    
    console.log("Submitting message:", userMessage);
    
    const trimmedMessage = userMessage.trim();
    const newMessage = { 
      user: true, 
      message: trimmedMessage, 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    
    setChatLog(prev => [...prev, newMessage]);
    setUserMessage("");
    setShowGreeting(false);
    setSuggestionsVisible(false);
    
    scrollToBottom();
    
    // Use setTimeout to ensure state updates before API call
    setTimeout(() => {
      handleBotResponse(trimmedMessage).catch(error => {
        console.error("Submit failed:", error);
        setApiError("Failed to send message. Please try again.");
      });
    }, 100);
  };

  const handleSuggestionClick = (question) => {
    if (conversationEnded || botResponding || checkingDocument || !hasDocument) return;
    
    setUserMessage(question);
    
    // Use a small delay to ensure state update before submit
    setTimeout(() => {
      if (inputRef.current?.form) {
        inputRef.current.form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
    }, 50);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const saveCurrentChat = useCallback(() => {
    if (chatLog.length > 0 && !activeChat) {
      const firstUserMsg = chatLog.find(msg => msg.user)?.message || 'Chat';
      const title = firstUserMsg.substring(0, 25) + (firstUserMsg.length > 25 ? "..." : "");
      const newChat = { 
        id: Date.now(), 
        title, 
        messages: [...chatLog], 
        date: new Date().toLocaleString() 
      };
      setChatHistory(prev => [newChat, ...prev]);
      setActiveChat(newChat.id);
      return newChat.id;
    }
    
    if (chatLog.length > 0 && activeChat !== null) {
      const currentChatIndex = chatHistory.findIndex(chat => chat.id === activeChat);
      if (currentChatIndex !== -1) {
        setChatHistory(prev => {
          const updatedHistory = [...prev];
          updatedHistory[currentChatIndex] = { 
            ...updatedHistory[currentChatIndex], 
            messages: [...chatLog] 
          };
          return updatedHistory;
        });
      }
      return activeChat;
    }
    
    return activeChat;
  }, [chatLog, activeChat, chatHistory]);

  const loadChat = (chatId) => {
    const chat = chatHistory.find(c => c.id === chatId);
    if (chat && chat.id !== activeChat) {
      saveCurrentChat();
      setChatLog(chat.messages);
      setActiveChat(chat.id);
      setShowGreeting(false);
      setConversationEnded(false);
      setApiError(null);
      
      if (isMobile) setSidebarOpen(false);
      
      setTimeout(scrollToBottom, 100);
    } else if (isMobile && chat && chat.id === activeChat) {
      setSidebarOpen(false);
    }
  };

  const startNewChat = useCallback(() => {
    if (checkingDocument) return;
    
    saveCurrentChat();
    setChatLog([]);
    setActiveChat(null);
    setShowGreeting(true);
    setSuggestionsVisible(true);
    setConversationEnded(false);
    setApiError(null);
    setLoginPromptShown(false);
    setShowLoginPrompt(false);
    
    if (isMobile) setSidebarOpen(false);
    
    // Focus input after a short delay
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, [saveCurrentChat, isMobile, checkingDocument]);

  const renderMessages = () => {
    const messagesToRender = chatLog.filter(msg => msg.message || msg.typing);
    
    return (
      <div className="space-y-4">
        {messagesToRender.map((msg, index) => (
          <div 
            key={`msg-${index}-${msg.timestamp}-${msg.user}`} 
            className={`flex ${msg.user ? 'justify-end' : 'justify-start'}`}
          >
            <div className="flex items-start max-w-full">
              {!msg.user && (
                <div className="mr-2 w-8 h-8 rounded-full bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] flex items-center justify-center overflow-hidden flex-shrink-0">
                  <InteractiveChatBot isTyping={msg.typing} />
                </div>
              )}
              
              <div 
                className={`px-4 py-3 rounded-2xl whitespace-pre-wrap break-words ${
                  msg.user 
                    ? 'bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] text-white rounded-tr-none' 
                    : 'bg-gray-100 text-gray-800 rounded-tl-none'
                }`} 
                style={{ maxWidth: MAX_MESSAGE_WIDTH }}
              >
                <div className="text-xs opacity-90 mb-1">
                  {msg.user ? "You" : "ChatHat"} • {msg.timestamp}
                </div>
                <div className="leading-relaxed">
                  {msg.message}
                  {msg.typing && <span className="ml-1 animate-pulse">...</span>}
                </div>
              </div>
              
              {msg.user && (
                <div className="ml-2 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                  <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold text-sm">
                    U
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderGreeting = () => {
    if (!showGreeting || checkingDocument) return null;
    
    return (
      <div className={`absolute inset-0 flex items-center justify-center pointer-events-none px-4 ${sidebarOpen && !isMobile ? 'lg:ml-40' : 'ml-0'}`}>
        <div className="text-center max-w-2xl">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] flex items-center justify-center shadow-sm">
            <InteractiveChatBot />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] bg-clip-text text-transparent mb-3">
            {getGreeting()}!
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-2">I'm ChatHat, your CPSU assistant</p>
          
          <DocumentStatusIndicator 
            hasDocument={hasDocument} 
            chunks={documentStatus.chunks} 
            hasMeaningfulText={documentQuality !== 'poor'} 
          />
          
          {hasDocument && documentQuality === 'poor' && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-2 rounded-lg mb-4 text-sm">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Document Quality Issue</span>
              </div>
              <p className="mt-1">The document may not have been parsed correctly. Responses might not be accurate.</p>
            </div>
          )}
          
          <p className="text-gray-500 text-sm md:text-base mb-6">
            {hasDocument ? "Ask me anything about the uploaded document" : "Waiting for a document to be uploaded by admin"}
          </p>
          
          {hasDocument && suggestionsVisible && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6" style={{ maxWidth: SUGGESTIONS_WIDTH }}>
              <SuggestionCard 
                question="What is CPSU's mission and vision?" 
                onClick={() => handleSuggestionClick("What is CPSU's mission and vision?")} 
                disabled={botResponding || conversationEnded} 
              />
              <SuggestionCard 
                question="What are the admission requirements?" 
                onClick={() => handleSuggestionClick("What are the admission requirements?")} 
                disabled={botResponding || conversationEnded} 
              />
              <SuggestionCard 
                question="What student services are available?" 
                onClick={() => handleSuggestionClick("What student services are available?")} 
                disabled={botResponding || conversationEnded} 
              />
              <SuggestionCard 
                question="What are the academic policies?" 
                onClick={() => handleSuggestionClick("What are the academic policies?")} 
                disabled={botResponding || conversationEnded} 
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderLoginPrompt = () => {
    if (!showLoginPrompt) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div ref={loginPromptRef} className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-xl">
          <div className="text-center mb-4">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-[#3eb489]/10 to-[#2d8b6d]/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#3eb489]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">Continue Chatting?</h3>
            <p className="text-gray-600 text-sm">Log in to save your chat history and access more features.</p>
          </div>
          <div className="flex flex-col space-y-2">
            <button 
              onClick={() => { 
                setShowLoginPrompt(false); 
                console.log("Navigate to Login"); 
              }} 
              className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] hover:shadow-lg text-white py-2 px-4 rounded-xl transition-all duration-200 font-medium"
            >
              Log In
            </button>
            <button 
              onClick={() => setShowLoginPrompt(false)} 
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-xl transition-all duration-200 font-medium"
            >
              Continue as Guest
            </button>
          </div>
          <p className="text-xs text-gray-500 text-center mt-3">
            You can continue for {MAX_GUEST_MESSAGES - chatLog.filter(msg => msg.user).length} more messages
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside 
        ref={sidebarRef} 
        className={`fixed top-0 left-0 bottom-0 z-30 ${SIDEBAR_WIDTH_MOBILE} ${SIDEBAR_WIDTH_DESKTOP} bg-white shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`} 
        aria-label="Chat sidebar"
      >
        <div className="flex flex-col p-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <Link to="/" className="flex items-center space-x-2 group" onClick={() => isMobile && setSidebarOpen(false)}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <div>
                <span className="text-sm font-bold bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] bg-clip-text text-transparent">CPSU ChatHat</span>
                <p className="text-xs text-gray-500">AI Assistant</p>
              </div>
            </Link>
          </div>
          
          <DocumentStatusIndicator 
            hasDocument={hasDocument} 
            chunks={documentStatus.chunks} 
            hasMeaningfulText={documentQuality !== 'poor'} 
          />
          
          <button 
            onClick={startNewChat} 
            disabled={checkingDocument} 
            className={`w-full bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] hover:shadow-lg text-white py-2 px-3 rounded-lg transition-all duration-200 flex items-center justify-center font-medium text-sm ${
              checkingDocument ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5'
            }`}
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {checkingDocument ? 'Checking...' : 'New Chat'}
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto py-3 px-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recent Chats</h3>
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{chatHistory.length}</span>
            </div>
            
            {chatHistory.length === 0 ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-500">No previous chats</p>
                <p className="text-xs text-gray-400 mt-1">Start a new conversation</p>
              </div>
            ) : (
              <div className="space-y-1">
                {chatHistory.map(chat => (
                  <ChatHistoryItem 
                    key={chat.id} 
                    chat={chat} 
                    isActive={activeChat === chat.id} 
                    onClick={() => loadChat(chat.id)} 
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="p-3 border-t border-gray-100 bg-gradient-to-t from-gray-50 to-white flex-shrink-0">
          <div className="space-y-1">
            <SettingsButton 
              onClick={() => { 
                console.log("Navigate to Login"); 
                if (isMobile) setSidebarOpen(false); 
              }} 
              label="Log In" 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                </svg>
              } 
            />
            
            <SettingsButton 
              onClick={() => { 
                console.log("Navigate to Sign Up"); 
                if (isMobile) setSidebarOpen(false); 
              }} 
              label="Sign Up" 
              variant="primary" 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              } 
            />
          </div>
        </div>
      </aside>
      
      {sidebarOpen && isMobile && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-20 lg:hidden" onClick={toggleSidebar} aria-hidden="true" />
      )}
      
      {/* Main Chat Area */}
      <main className={`flex-1 flex flex-col h-screen transition-[margin-left] duration-300 ease-in-out ${sidebarOpen ? 'lg:ml-80' : 'ml-0'}`}>
        <header className="bg-white/80 backdrop-blur-sm shadow-sm p-3 flex items-center space-x-3 sticky top-0 z-10 flex-shrink-0">
          <SidebarToggleIcon isOpen={sidebarOpen} onClick={toggleSidebar} />
          <div className="flex-1 min-w-0">
            <h1 className="text-base lg:text-lg font-semibold text-gray-800 truncate">
              {activeChat ? chatHistory.find(c => c.id === activeChat)?.title || 'Conversation' : 'CPSU ChatHat'}
            </h1>
            <div className="flex items-center space-x-2">
              {chatLog.length > 0 && (
                <p className="text-xs text-gray-500">
                  {chatLog.filter(msg => msg.user).length} messages • Last active: {chatLog[chatLog.length - 1]?.timestamp}
                </p>
              )}
              {!hasDocument && !checkingDocument && (
                <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full">No document loaded</span>
              )}
              {hasDocument && documentQuality === 'poor' && (
                <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full">Low quality text</span>
              )}
            </div>
          </div>
        </header>
        
        <div ref={chatContainerRef} className="flex-grow overflow-y-auto p-3 md:p-4 bg-white pb-28">
          <div className="mx-auto max-w-4xl">
            {chatLog.length === 0 && renderGreeting()}
            {chatLog.length > 0 && renderMessages()}
            <div ref={messagesEndRef} />
          </div>
          
          {apiError && (
            <div className="mx-auto max-w-4xl mt-3">
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
                {apiError}
              </div>
            </div>
          )}
          
          {checkingDocument && (
            <div className="mx-auto max-w-4xl mt-3">
              <div className="bg-blue-50 border border-blue-200 text-blue-700 px-3 py-2 rounded-lg text-sm flex items-center">
                <svg className="w-3 h-3 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Checking document status...
              </div>
            </div>
          )}
        </div>
        
        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white p-3 flex-shrink-0 w-full fixed bottom-0 left-0 right-0">
          <div className="mx-auto max-w-4xl">
            <form onSubmit={handleSubmit} className="relative">
              <div className="relative bg-gray-50 rounded-xl border border-gray-300 focus-within:border-[#3eb489] focus-within:ring-1 focus-within:ring-[#3eb489] transition-all duration-200">
                <input 
                  ref={inputRef}
                  type="text" 
                  value={userMessage} 
                  onChange={handleMessageChange} 
                  placeholder={
                    checkingDocument 
                      ? "Checking document status..." 
                      : conversationEnded 
                        ? "Please log in to continue chatting..." 
                        : hasDocument 
                          ? "Ask anything about the uploaded document..." 
                          : "No document loaded. Please wait for admin..."
                  }
                  className="w-full px-4 py-3 border-none focus:ring-0 rounded-xl text-sm bg-transparent placeholder-gray-500 disabled:opacity-50"
                  disabled={botResponding || conversationEnded || checkingDocument || !hasDocument}
                  aria-label="Type your message"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (!botResponding && userMessage.trim() && hasDocument && !checkingDocument) {
                        handleSubmit(e);
                      }
                    }
                  }}
                />
                <button 
                  type="submit" 
                  disabled={botResponding || !userMessage.trim() || conversationEnded || checkingDocument || !hasDocument}
                  className={`absolute right-1.5 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] hover:shadow-lg text-white p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${
                    botResponding ? 'animate-pulse' : 'hover:scale-105'
                  }`}
                  aria-label="Send message"
                >
                  {botResponding ? (
                    <svg className="w-4 h-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
                    </svg>
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between mt-1 px-1">
                <p className="text-xs text-gray-500">
                  {checkingDocument 
                    ? "Checking document status..." 
                    : conversationEnded 
                      ? "Conversation limit reached" 
                      : hasDocument 
                        ? "Type your question and press Enter" 
                        : "Waiting for document to be uploaded"
                  }
                </p>
                {!conversationEnded && !checkingDocument && (
                  <p className="text-xs text-gray-500">
                    {MAX_GUEST_MESSAGES - chatLog.filter(msg => msg.user).length} messages remaining
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </main>
      
      {renderLoginPrompt()}
    </div>
  );
};

export default Chat;