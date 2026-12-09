import { useEffect, useMemo, useRef, useState } from "react";

import {
  Search,
  Send,
  Paperclip,
  MoreHorizontal,
  Phone,
  Video,
  ArrowLeft,
  Check,
  CheckCheck,
  MessageCircle,
  Smile,
  Plus,
  X,
  Info,
  ShieldCheck
} from "lucide-react";

import "../../styles/messages.css";

/*
  UNFAZED MESSAGING MODULE

  This is a frontend demonstration.

  Messages are stored in local React state.
  They are not transmitted to another user.
  They are not persisted to a database.

  Real communication requires:
  - Authenticated backend endpoints
  - Conversation and message models
  - WebSocket or Socket.IO integration
  - Therapist/client authorization
  - Secure message storage
*/

const initialConversations = [
  {
    id: 1,
    name: "Ananya Sharma",
    initials: "AS",
    email: "ananya@example.com",
    color: "sage",
    online: true,
    unread: 2,
    lastMessage: "Thank you for today's session.",
    lastMessageTime: "10:42 AM",
    messages: [
      {
        id: 101,
        sender: "client",
        text: "Hello doctor, I wanted to ask something about our previous session.",
        time: "10:10 AM"
      },
      {
        id: 102,
        sender: "therapist",
        text: "Of course, Ananya. Please tell me what is on your mind.",
        time: "10:15 AM",
        read: true
      },
      {
        id: 103,
        sender: "client",
        text: "I have been trying the breathing exercise you suggested.",
        time: "10:25 AM"
      },
      {
        id: 104,
        sender: "client",
        text: "Thank you for today's session.",
        time: "10:42 AM"
      }
    ]
  },
  {
    id: 2,
    name: "Rahul Mehta",
    initials: "RM",
    email: "rahul@example.com",
    color: "peach",
    online: false,
    unread: 0,
    lastMessage: "I will confirm my next appointment.",
    lastMessageTime: "Yesterday",
    messages: [
      {
        id: 201,
        sender: "therapist",
        text: "Hello Rahul, I hope you are doing well.",
        time: "Yesterday",
        read: true
      },
      {
        id: 202,
        sender: "client",
        text: "I am doing better. I will confirm my next appointment.",
        time: "Yesterday"
      }
    ]
  },
  {
    id: 3,
    name: "Priya Nair",
    initials: "PN",
    email: "priya@example.com",
    color: "lavender",
    online: true,
    unread: 1,
    lastMessage: "Could we discuss my progress?",
    lastMessageTime: "Yesterday",
    messages: [
      {
        id: 301,
        sender: "client",
        text: "Could we discuss my progress?",
        time: "Yesterday"
      }
    ]
  },
  {
    id: 4,
    name: "Arjun Kumar",
    initials: "AK",
    email: "arjun@example.com",
    color: "blue",
    online: false,
    unread: 0,
    lastMessage: "Received, thank you.",
    lastMessageTime: "Nov 21",
    messages: [
      {
        id: 401,
        sender: "therapist",
        text: "I have shared the appointment details with you.",
        time: "Nov 21",
        read: true
      },
      {
        id: 402,
        sender: "client",
        text: "Received, thank you.",
        time: "Nov 21"
      }
    ]
  },
  {
    id: 5,
    name: "Meera Reddy",
    initials: "MR",
    email: "meera@example.com",
    color: "rose",
    online: false,
    unread: 0,
    lastMessage: "See you at the next session.",
    lastMessageTime: "Nov 20",
    messages: [
      {
        id: 501,
        sender: "client",
        text: "See you at the next session.",
        time: "Nov 20"
      }
    ]
  }
];

const getCurrentTime = () => {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });
};

function Messages() {
  const [conversations, setConversations] = useState(
    initialConversations
  );

  const [selectedConversationId, setSelectedConversationId] =
    useState(1);

  const [searchTerm, setSearchTerm] = useState("");

  const [messageInput, setMessageInput] = useState("");

  const [showMobileChat, setShowMobileChat] = useState(false);

  const [showConversationInfo, setShowConversationInfo] =
    useState(false);

  const [showNewMessage, setShowNewMessage] = useState(false);

  const [newMessageSearch, setNewMessageSearch] = useState("");

  const messagesEndRef = useRef(null);

  const inputRef = useRef(null);

  // Selected conversation

  const selectedConversation = conversations.find(
    (conversation) =>
      conversation.id === selectedConversationId
  );

  // Filter conversations

  const filteredConversations = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return conversations.filter((conversation) => {
      return (
        conversation.name.toLowerCase().includes(search) ||
        conversation.lastMessage.toLowerCase().includes(search)
      );
    });
  }, [conversations, searchTerm]);

  // Unread messages count

  const unreadCount = conversations.reduce(
    (total, conversation) =>
      total + conversation.unread,
    0
  );

  // Scroll to latest message

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [
    selectedConversationId,
    selectedConversation?.messages.length
  ]);

  // Select conversation and clear unread count

  const handleSelectConversation = (conversationId) => {
    setSelectedConversationId(conversationId);

    setShowMobileChat(true);

    setShowConversationInfo(false);

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === conversationId
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  };

  // Send a message

  const handleSendMessage = (event) => {
    event.preventDefault();

    const message = messageInput.trim();

    if (!message || !selectedConversation) return;

    const newMessage = {
      id: Date.now(),
      sender: "therapist",
      text: message,
      time: getCurrentTime(),
      read: false
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedConversationId
          ? {
              ...conversation,
              messages: [
                ...conversation.messages,
                newMessage
              ],
              lastMessage: message,
              lastMessageTime: "Just now"
            }
          : conversation
      )
    );

    setMessageInput("");

    inputRef.current?.focus();
  };

  // Start a new conversation with an existing demo client

  const handleStartConversation = (conversationId) => {
    handleSelectConversation(conversationId);

    setShowNewMessage(false);

    setNewMessageSearch("");
  };

  // Filter contacts for new conversation

  const availableContacts = conversations.filter(
    (conversation) =>
      conversation.name
        .toLowerCase()
        .includes(newMessageSearch.toLowerCase())
  );

  return (
    <div className="messages-page">

      {/* PAGE HEADER */}

      <div className="messages-page-header">

        <div>
          <span className="messages-eyebrow">
            CLIENT COMMUNICATION
          </span>

          <h1>Messages</h1>

          <p>
            Stay connected with your clients through meaningful
            conversations.
          </p>
        </div>

        <button
          className="new-message-button"
          onClick={() => setShowNewMessage(true)}
        >
          <Plus size={16} />
          New conversation
        </button>

      </div>

      {/* DEMO NOTICE */}

      <div className="messages-demo-notice">
        <Info size={16} />

        <span>
          Demonstration mode: messages are stored locally
          and are not delivered to clients.
        </span>
      </div>

      {/* MESSAGE WORKSPACE */}

      <section className="messages-workspace">

        {/* LEFT SIDEBAR */}

        <aside
          className={`conversation-sidebar ${
            showMobileChat ? "mobile-hidden" : ""
          }`}
        >

          {/* Sidebar Header */}

          <div className="conversation-sidebar-header">

            <div>
              <h2>Conversations</h2>

              <span>
                {conversations.length} contacts
              </span>
            </div>

            <div className="conversation-total-badge">
              <MessageCircle size={15} />

              {unreadCount}
            </div>

          </div>

          {/* Search */}

          <div className="conversation-search">

            <Search size={16} />

            <input
              type="search"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              aria-label="Search conversations"
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}

          </div>

          {/* Conversation List */}

          <div className="conversation-list">

            <div className="conversation-list-label">
              ALL MESSAGES
            </div>

            {filteredConversations.length === 0 ? (
              <div className="conversation-empty">
                <MessageCircle size={23} />

                <p>No conversations found.</p>
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  className={`conversation-item ${
                    selectedConversationId === conversation.id
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    handleSelectConversation(conversation.id)
                  }
                >

                  <div className="conversation-avatar-wrapper">

                    <div
                      className={`conversation-avatar avatar-${conversation.color}`}
                    >
                      {conversation.initials}
                    </div>

                    {conversation.online && (
                      <span className="online-indicator" />
                    )}

                  </div>

                  <div className="conversation-item-content">

                    <div className="conversation-item-top">

                      <strong>
                        {conversation.name}
                      </strong>

                      <span className="conversation-time">
                        {conversation.lastMessageTime}
                      </span>

                    </div>

                    <div className="conversation-item-bottom">

                      <p>
                        {conversation.lastMessage}
                      </p>

                      {conversation.unread > 0 && (
                        <span className="unread-badge">
                          {conversation.unread}
                        </span>
                      )}

                    </div>

                  </div>

                </button>
              ))
            )}

          </div>

          {/* Sidebar Footer */}

          <div className="conversation-sidebar-footer">

            <ShieldCheck size={16} />

            <span>
              Secure communication should be enabled
              through the production backend.
            </span>

          </div>

        </aside>

        {/* RIGHT CHAT PANEL */}

        <div
          className={`chat-panel ${
            showMobileChat ? "mobile-visible" : ""
          }`}
        >

          {selectedConversation ? (
            <>

              {/* Chat Header */}

              <div className="chat-header">

                <div className="chat-contact-info">

                  <button
                    className="chat-back-button"
                    onClick={() => setShowMobileChat(false)}
                    aria-label="Back to conversations"
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <div
                    className={`conversation-avatar avatar-${selectedConversation.color}`}
                  >
                    {selectedConversation.initials}
                  </div>

                  <div>
                    <h3>
                      {selectedConversation.name}
                    </h3>

                    <span>
                      {selectedConversation.online
                        ? "Online"
                        : "Client"}
                    </span>
                  </div>

                </div>

                <div className="chat-header-actions">

                  <button
                    title="Voice calls are not configured"
                    aria-label="Voice call unavailable"
                    onClick={() =>
                      alert("Voice calling is not configured in demo mode.")
                    }
                  >
                    <Phone size={17} />
                  </button>

                  <button
                    title="Video calls are not configured"
                    aria-label="Video call unavailable"
                    onClick={() =>
                      alert("Video calling is not configured in demo mode.")
                    }
                  >
                    <Video size={17} />
                  </button>

                  <button
                    title="Conversation information"
                    aria-label="Conversation information"
                    onClick={() =>
                      setShowConversationInfo((previous) => !previous)
                    }
                  >
                    <MoreHorizontal size={19} />
                  </button>

                </div>

              </div>

              {/* Chat Information Panel */}

              {showConversationInfo && (
                <div className="chat-information-panel">

                  <div className="chat-information-heading">
                    <strong>Contact information</strong>

                    <button
                      onClick={() => setShowConversationInfo(false)}
                      aria-label="Close contact information"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div className="chat-information-contact">
                    <div
                      className={`conversation-avatar avatar-${selectedConversation.color}`}
                    >
                      {selectedConversation.initials}
                    </div>

                    <h3>{selectedConversation.name}</h3>

                    <p>{selectedConversation.email}</p>
                  </div>

                  <div className="chat-information-note">
                    <Info size={15} />

                    <p>
                      Contact information is fictional demonstration data.
                    </p>
                  </div>

                </div>
              )}

              {/* Chat Body */}

              <div className="chat-body">

                <div className="chat-date-divider">
                  <span>Today</span>
                </div>

                {selectedConversation.messages.map(
                  (message, index) => {
                    const isTherapist =
                      message.sender === "therapist";

                    return (
                      <div
                        key={message.id}
                        className={`chat-message-row ${
                          isTherapist
                            ? "sent-message-row"
                            : "received-message-row"
                        }`}
                      >

                        {!isTherapist && (
                          <div
                            className={`chat-message-avatar avatar-${selectedConversation.color}`}
                          >
                            {selectedConversation.initials}
                          </div>
                        )}

                        <div className="chat-message-content">

                          <div
                            className={`chat-message-bubble ${
                              isTherapist
                                ? "sent-message"
                                : "received-message"
                            }`}
                          >
                            {message.text}
                          </div>

                          <div className="chat-message-meta">

                            <span>
                              {message.time}
                            </span>

                            {isTherapist && (
                              <span className="message-read-indicator">
                                {message.read ? (
                                  <CheckCheck size={13} />
                                ) : (
                                  <Check size={13} />
                                )}
                              </span>
                            )}

                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

                <div ref={messagesEndRef} />

              </div>

              {/* Chat Composer */}

              <div className="chat-composer-wrapper">

                <form
                  className="chat-composer"
                  onSubmit={handleSendMessage}
                >

                  <button
                    type="button"
                    className="composer-attachment-button"
                    title="Attachments are not configured"
                    onClick={() =>
                      alert("File sharing will be available after backend integration.")
                    }
                  >
                    <Paperclip size={18} />
                  </button>

                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Write a message..."
                    value={messageInput}
                    onChange={(event) =>
                      setMessageInput(event.target.value)
                    }
                    aria-label="Write a message"
                    maxLength={2000}
                  />

                  <button
                    type="button"
                    className="composer-emoji-button"
                    title="Emoji picker is not configured"
                    onClick={() =>
                      setMessageInput((previous) => previous + " 🙂")
                    }
                  >
                    <Smile size={18} />
                  </button>

                  <button
                    type="submit"
                    className="composer-send-button"
                    disabled={!messageInput.trim()}
                    aria-label="Send message"
                  >
                    <Send size={17} />
                  </button>

                </form>

                <div className="composer-footer">
                  <span>
                    Press Enter to send
                  </span>

                  <span>
                    {messageInput.length}/2000
                  </span>
                </div>

              </div>

            </>
          ) : (
            <div className="chat-empty-state">

              <div className="chat-empty-icon">
                <MessageCircle size={34} />
              </div>

              <h2>Select a conversation</h2>

              <p>
                Choose a client from the conversation list
                to view messages.
              </p>

            </div>
          )}

        </div>

      </section>

      {/* NEW CONVERSATION MODAL */}

      {showNewMessage && (
        <div
          className="new-conversation-backdrop"
          onClick={() => setShowNewMessage(false)}
        >

          <div
            className="new-conversation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-conversation-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="new-conversation-header">

              <div>
                <span className="messages-eyebrow">
                  CLIENT COMMUNICATION
                </span>

                <h2 id="new-conversation-title">
                  New conversation
                </h2>
              </div>

              <button
                onClick={() => setShowNewMessage(false)}
                aria-label="Close new conversation"
              >
                <X size={19} />
              </button>

            </div>

            <div className="new-conversation-search">

              <Search size={16} />

              <input
                type="search"
                placeholder="Search clients..."
                value={newMessageSearch}
                onChange={(event) =>
                  setNewMessageSearch(event.target.value)
                }
              />

            </div>

            <div className="new-conversation-contact-list">

              {availableContacts.length === 0 ? (
                <p className="new-conversation-empty">
                  No clients found.
                </p>
              ) : (
                availableContacts.map((contact) => (
                  <button
                    key={contact.id}
                    className="new-conversation-contact"
                    onClick={() =>
                      handleStartConversation(contact.id)
                    }
                  >

                    <div
                      className={`conversation-avatar avatar-${contact.color}`}
                    >
                      {contact.initials}
                    </div>

                    <div>
                      <strong>{contact.name}</strong>

                      <span>{contact.email}</span>
                    </div>

                    <Plus size={17} />

                  </button>
                ))
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Messages;