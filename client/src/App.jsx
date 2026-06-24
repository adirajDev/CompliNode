// src/App.jsx
import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatContainer from './components/ChatContainer';

function App() {
  const [query, setQuery] = useState('');
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef(null);

  // Side-effect: Keep view viewport locked to bottom context
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat, loading]);

  const askCompliNode = async (e) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userMessage = query;
    const newChat = [...chat, { role: 'user', text: userMessage }];
    setChat(newChat);
    setQuery('');
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5515';
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userMessage }),
      });
      
      const data = await response.json();
      setChat([...newChat, { role: 'ai', text: data.answer }]);
    } catch (error) {
      setChat([...newChat, { role: 'ai', text: "Error connecting to CompliNode backend server. Please verify your application context." }]);
    }
    setLoading(false);
  };

  return (
    <div className="flex h-screen w-screen bg-slate-50 font-sans text-slate-800 antialiased overflow-hidden">
      <div className="flex flex-col flex-1 h-full max-w-4xl mx-auto bg-white border-x border-slate-200 shadow-sm">
        
        <Header />

        <ChatContainer 
          chat={chat} 
          loading={loading} 
          chatBottomRef={chatBottomRef} 
        />

        <Footer 
          query={query}
          setQuery={setQuery}
          loading={loading}
          onSubmit={askCompliNode}
        />

      </div>
    </div>
  );
}

export default App;