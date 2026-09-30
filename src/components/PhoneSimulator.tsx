'use client';

import React, { useState } from 'react';
import { Send, Camera, Phone, Video, ChevronLeft, Sparkles, CheckCircle2 } from 'lucide-react';

interface PhoneSimulatorProps {
  onTriggerSelect?: (keyword: string) => void;
}

const PRESET_KEYWORDS = [
  { label: 'LINK', hint: 'Reel Comment' },
  { label: 'PRICE', hint: 'Post Comment' },
  { label: 'GUIDE', hint: 'Story Reply' },
  { label: 'DEAL', hint: 'Direct Message' },
];

export const PhoneSimulator: React.FC<PhoneSimulatorProps> = ({ onTriggerSelect }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'user', text: 'LINK please!', time: '9:41 AM' },
    {
      id: 2,
      sender: 'bot',
      text: "Hey! Thanks for commenting 🙌 Here's the link you asked for:",
      button: 'Shop Now →',
      buttonUrl: '#',
      time: '9:41 AM',
    },
    { id: 3, sender: 'user', text: 'Omg that was instant, thank you!', time: '9:41 AM' },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendKeyword = (keywordText: string) => {
    if (!keywordText.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: keywordText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    if (onTriggerSelect) {
      onTriggerSelect(keywordText);
    }

    // Simulate instant automated response from CreatorFlow engine
    setTimeout(() => {
      let botResponse = "Hey! Thanks for connecting 🙌 Here is the instant access link:";
      let btnLabel = "Access Now →";

      const upper = keywordText.toUpperCase();
      if (upper.includes('PRICE')) {
        botResponse = "Sent you the full pricing breakdown & exclusive 20% discount code! 👇";
        btnLabel = "View Pricing →";
      } else if (upper.includes('GUIDE')) {
        botResponse = "Here's your free Instagram Growth Playbook PDF as requested! 👇";
        btnLabel = "Download PDF Guide →";
      } else if (upper.includes('DEAL')) {
        botResponse = "Your VIP discount code 'SAVE50' has been unlocked! Click below to apply 👇";
        btnLabel = "Claim 50% Off →";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: botResponse,
          button: btnLabel,
          buttonUrl: '#',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] rounded-[48px] border-[10px] border-zinc-800 bg-black p-3 shadow-2xl shadow-lime-500/10 transition-all duration-300 hover:shadow-lime-500/20">
      {/* Dynamic Island / iPhone Notch */}
      <div className="absolute top-4 left-1/2 z-20 h-5 w-28 -translate-x-1/2 rounded-full bg-black flex items-center justify-between px-3">
        <div className="h-2.5 w-2.5 rounded-full bg-zinc-900 border border-zinc-800" />
        <div className="h-2 w-2 rounded-full bg-blue-900/60" />
      </div>

      {/* Phone Screen Container */}
      <div className="relative flex h-[580px] w-full flex-col overflow-hidden rounded-[36px] bg-white text-slate-900 font-sans">
        
        {/* Status Bar */}
        <div className="flex justify-between items-center px-6 pt-2 text-[11px] font-semibold text-slate-900">
          <span>9:41</span>
          <div className="flex items-center space-x-1 text-slate-900">
            <span className="text-[10px]">5G</span>
            <div className="w-4 h-2.5 border border-slate-900 rounded-sm p-[1px]">
              <div className="h-full bg-slate-900 w-3/4 rounded-2xs" />
            </div>
          </div>
        </div>

        {/* IG Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
          <div className="flex items-center space-x-2.5">
            <ChevronLeft className="h-5 w-5 text-slate-700 cursor-pointer" />
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-100 font-bold text-slate-700 text-xs">
                  NF
                </div>
              </div>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-bold text-slate-900">new_follower</span>
                <CheckCircle2 className="h-3 w-3 text-blue-500 fill-blue-500 text-white" />
              </div>
              <span className="text-[10px] text-slate-400">Active now</span>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-slate-700">
            <Phone className="h-4 w-4" />
            <Video className="h-4 w-4" />
          </div>
        </div>

        {/* Conversation Timestamp */}
        <div className="text-center my-2">
          <span className="text-[10px] font-medium text-slate-400">Today 9:41 AM</span>
        </div>

        {/* Preset Keyword Pills */}
        <div className="px-3 py-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">Try:</span>
          {PRESET_KEYWORDS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleSendKeyword(item.label)}
              className="flex items-center space-x-1 rounded-full bg-slate-100 hover:bg-lime-300 hover:text-black px-2.5 py-1 text-[10px] font-bold text-slate-700 transition"
            >
              <span>{item.label}</span>
              <Sparkles className="h-2.5 w-2.5 text-lime-600" />
            </button>
          ))}
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto px-3.5 py-2 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-slate-200 text-slate-900 rounded-br-xs font-medium'
                    : 'bg-blue-500 text-white rounded-bl-xs font-normal shadow-sm'
                }`}
              >
                {msg.text}
                {msg.button && (
                  <div className="mt-2.5">
                    <button className="flex w-full items-center justify-center space-x-1 rounded-xl bg-white px-3 py-2 text-[11px] font-bold text-blue-600 shadow-md hover:bg-slate-50 transition active:scale-95">
                      <span>{msg.button}</span>
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[9px] text-slate-400 mt-1 px-1">{msg.time}</span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center space-x-1.5 rounded-2xl bg-blue-500/10 px-3 py-2 w-fit">
              <span className="text-[10px] font-medium text-blue-600">CreatorFlow replying...</span>
              <div className="flex space-x-1">
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.3s]" />
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.15s]" />
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500" />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Chat Input */}
        <div className="border-t border-slate-100 p-2.5 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendKeyword(inputVal);
            }}
            className="flex items-center space-x-2 rounded-full bg-slate-100 px-3 py-1.5"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-500">
              <Camera className="h-3.5 w-3.5" />
            </div>
            <input
              type="text"
              placeholder="Message..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputVal.trim()}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                inputVal.trim()
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
