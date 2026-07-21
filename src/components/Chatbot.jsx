import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../utils/audio';
import { MessageSquare, X, Send, Bot, User, CornerDownLeft, Sparkles } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am Shreya's AI Assistant. Ask me anything about her skills, CGPA, projects, experience, or contact information!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const cannedQuestions = [
    { text: 'About Shreya', id: 'about' },
    { text: 'Tech Stack & Skills', id: 'skills' },
    { text: 'Projects Showcase', id: 'projects' },
    { text: 'Academics & CGPA', id: 'academics' },
    { text: 'Contact Info', id: 'contact' }
  ];

  const answers = {
    about: "Shreya Nidavani is an Information Science student at KLS Gogte Institute of Technology, Belagavi. She excels in Java, Data Structures, OOP, and modern Web Development.",
    skills: "Shreya's primary technical skills include: Java, Data Structures & Algorithms (DSA), React.js, JavaScript, HTML5, CSS3, MySQL, Git, GitHub, and VS Code.",
    projects: "Shreya has built multiple interactive projects: 1) Recipe Management System (Full CRUD & Search), 2) Java Banking & ATM Security Engine, 3) Data Structure Visualizer, 4) Smart Irrigation Telemetry AI.",
    contact: "Reach Shreya via Email: shreyanidavani203@gmail.com, Phone: +91 6362220448, Location: Belagavi, Karnataka, India.",
    academics: "Shreya maintains an outstanding academic record with a 9.40 CGPA in B.E. Information Science (KLS GIT), 96% in 12th PUC (PCMB), and 94% in 10th SSLC."
  };

  const getSmartReply = (userQuery) => {
    const q = userQuery.toLowerCase();
    
    if (q.includes('cgpa') || q.includes('marks') || q.includes('grade') || q.includes('education') || q.includes('college') || q.includes('school') || q.includes('puc') || q.includes('sslc')) {
      return answers.academics;
    }
    if (q.includes('skill') || q.includes('java') || q.includes('python') || q.includes('react') || q.includes('stack') || q.includes('language') || q.includes('mysql') || q.includes('html') || q.includes('css')) {
      return answers.skills;
    }
    if (q.includes('project') || q.includes('recipe') || q.includes('bank') || q.includes('app') || q.includes('code') || q.includes('demo')) {
      return answers.projects;
    }
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('call') || q.includes('mail') || q.includes('address') || q.includes('location')) {
      return answers.contact;
    }
    if (q.includes('who') || q.includes('about') || q.includes('shreya') || q.includes('bio') || q.includes('hi') || q.includes('hello')) {
      return answers.about;
    }
    if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
      return "You can view and print Shreya's complete Resume directly by clicking the 'VIEW RESUME' button in the Navigation Bar or Hero section!";
    }

    return "Shreya Nidavani is a talented Information Science Engineer with a 9.40 CGPA. She is proficient in Java, DSA, React, and MySQL. Feel free to contact her at shreyanidavani203@gmail.com or ask about her projects and skills!";
  };

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleToggle = () => {
    audio.playClick();
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (textToSend) => {
    const query = textToSend || inputVal;
    if (!query.trim()) return;

    audio.playClick();
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Add User message
    const userMsg = { sender: 'user', text: query, timestamp: timeStr };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputVal('');
    setIsTyping(true);

    // Bot response delay
    setTimeout(() => {
      const botReply = getSmartReply(query);
      const botMsg = { sender: 'bot', text: botReply, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
      audio.playClick();
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-outfit">
      
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={handleToggle}
          onMouseEnter={() => audio.playHover()}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-electric text-white flex items-center justify-center shadow-[0_4px_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_#00f0ff] transition-all duration-300 transform hover:scale-105 active:scale-95 group"
          title="Open AI Assistant"
        >
          <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {/* Chat Window Popup */}
      {isOpen && (
        <div className="w-80 sm:w-96 h-[490px] glass-panel border border-cyber-cyan/30 rounded-2xl flex flex-col justify-between overflow-hidden shadow-2xl animate-fade-in">
          
          {/* Header Panel */}
          <div className="bg-cyber-dark p-4 flex items-center justify-between border-b border-white/10 select-none">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan rounded-lg">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white tracking-wide flex items-center gap-1">
                  SHREYA_AI.EXE <Sparkles size={10} className="text-cyber-cyan" />
                </h4>
                <div className="flex items-center gap-1 text-[8px] font-mono text-cyber-cyan">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
                  ONLINE & READY
                </div>
              </div>
            </div>

            <button
              onClick={handleToggle}
              onMouseEnter={() => audio.playHover()}
              className="p-1.5 border border-white/5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-cyber-dark/60">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div className={`p-1.5 h-7 w-7 rounded-full border flex items-center justify-center shrink-0 ${
                  msg.sender === 'user' 
                    ? 'bg-cyber-purple/20 border-cyber-purple text-cyber-purple' 
                    : 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan'
                }`}>
                  {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                </div>

                <div className={`space-y-1 p-3 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyber-purple/20 border border-cyber-purple/40 text-white rounded-tr-none'
                    : 'bg-white/[0.03] border border-white/10 text-gray-200 rounded-tl-none'
                }`}>
                  <p>{msg.text}</p>
                  <span className="text-[7px] font-mono text-gray-500 block text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 max-w-[85%]">
                <div className="p-1.5 h-7 w-7 rounded-full border bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan flex items-center justify-center">
                  <Bot size={12} />
                </div>
                <div className="bg-white/[0.03] border border-white/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="p-2.5 bg-cyber-dark/80 border-t border-white/5 flex gap-1.5 overflow-x-auto">
            {cannedQuestions.map((q) => (
              <button
                key={q.id}
                onClick={() => handleSendMessage(q.text)}
                onMouseEnter={() => audio.playHover()}
                className="px-2.5 py-1 bg-white/5 border border-white/10 hover:border-cyber-cyan/40 rounded-full text-[10px] text-gray-400 hover:text-cyber-cyan whitespace-nowrap transition-all"
              >
                {q.text}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="bg-cyber-dark p-3 border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask custom question..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan font-space"
            />
            <button
              type="submit"
              className="p-2 bg-cyber-cyan text-black rounded-lg hover:shadow-[0_0_10px_#00f0ff] transition-all font-bold"
            >
              <Send size={14} />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};

export default Chatbot;
