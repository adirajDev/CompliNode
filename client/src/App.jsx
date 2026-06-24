import { useState } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const askFinSense = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const newChat = [...chat, { role: 'user', text: query }];
    setChat(newChat);
    setQuery('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query }),
      });
      
      const data = await response.json();
      setChat([...newChat, { role: 'ai', text: data.answer }]);
    } catch (error) {
      setChat([...newChat, { role: 'ai', text: "Error connecting to FinSense backend." }]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-10">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-[600px]">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 text-center font-bold text-xl">
          FinSense RAG <span className="text-sm font-normal text-slate-300 block">RBI Digital Lending Assistant</span>
        </div>

        {/* Chat Window */}
        <div className="flex-1 p-6 overflow-y-auto bg-slate-50 space-y-4">
          {chat.length === 0 && (
            <p className="text-gray-400 text-center mt-20">Ask a question about RBI digital lending guidelines...</p>
          )}
          {chat.map((msg, idx) => (
            <div key={idx} className={`p-4 rounded-lg max-w-[85%] ${msg.role === 'user' ? 'bg-blue-600 text-white self-end ml-auto' : 'bg-gray-200 text-slate-800'}`}>
              {msg.text}
            </div>
          ))}
          {loading && <div className="text-slate-500 animate-pulse">FinSense is analyzing guidelines...</div>}
        </div>

        {/* Input Area */}
        <form onSubmit={askFinSense} className="p-4 bg-white border-t flex gap-2">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Can lending apps access my contacts?" 
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button type="submit" className="bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition">
            Ask
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;