import React from 'react';

const ChatBubble = ({ sender, text }) => {
  return (
    <div className={`bubble ${sender === 'You' ? 'user' : 'ai'}`}>
      <strong>{sender}:</strong> {text}
    </div>
  );
};

export default ChatBubble;
