import React, { useState } from 'react';
import ChatBubble from '../components/ChatBubble';
import '../styles/chat.css';
import { getMockResponse } from '../data/mockResponses';

const App = () => {
  const [messages, setMessages] = useState([
    { sender: 'BookiAI', text: 'Hi! What service do you need today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    const userMessage = { sender: 'You', text: input };
    const aiResponse = { sender: 'BookiAI', text: getMockResponse(input) };
    setMessages((prev) => [...prev, userMessage, aiResponse]);
    setInput('');
  };

  return (
    <div className='chat-container'>
      <h1>BookiAI</h1>
      <div className='chat-window'>
        {messages.map((msg, i) => (
          <ChatBubble key={i} sender={msg.sender} text={msg.text} />
        ))}
      </div>
      <div className='chat-input'>
        <input
          type='text'
          placeholder='Type your request...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default App;
