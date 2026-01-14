import React, { useState, useEffect, memo, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "./header";

// Memoized Loading Spinner Component
const LoadingSpinner = memo(() => (
  <div
    className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 z-50"
    role="status"
    aria-label="Loading"
  >
    <div className="text-center">
      <div className="flex space-x-2 mb-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] rounded-full animate-bounce"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </div>
  </div>
));

// Feature Card Component
const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#3eb489] group">
    <div className="w-12 h-12 bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

// Content Item Component
const ContentItem = ({ item, index }) => {
  const getPath = (itemName) => {
    return `/${itemName.toLowerCase().replace(/\s+/g, "-")}`;
  };

  return (
    <li className="group relative">
      <Link
        to={getPath(item)}
        className="flex items-center p-3 rounded-lg hover:bg-[#f0f9f5] transition-all duration-300 border border-transparent hover:border-[#3eb489]"
        aria-label={`Learn about ${item}`}
      >
        <span className="w-6 h-6 bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] text-white rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">
          ✓
        </span>
        <span className="text-gray-700 group-hover:text-[#3eb489] transition-colors duration-300">
          {item}
        </span>
      </Link>
    </li>
  );
};

// Interactive Bot Component for Main.jsx
const InteractiveBot = ({ botReady }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [botStarted, setBotStarted] = useState(false);

  useEffect(() => {
    console.log("Bot component mounted, injecting script...");

    const botScript = `
      console.log("Bot script loaded, initializing...");

      const chat = document.getElementById('botChat');
      const bot = document.getElementById('botCanvas');
      const pupils = document.querySelectorAll('.pupil');
      const sockets = document.querySelectorAll('.eyeSocket');
      const rightArm = document.querySelector('.armR');

      let isWaving = false;
      let isTalking = false;
      let currentState = 'idle';

      const handbookLines = [
        "Keep our campus clean and green! 🌿",
        "The Library is a quiet study zone. 📖",
        "Always wear your ID on campus. 🆔",
        "Check your schedule for today's classes! ✍️",
        "I'm here to help with handbook rules! 🤖",
        "Stay hydrated during study sessions! 💧",
        "Don't forget to backup your assignments! 💾",
        "Group study helps everyone learn better! 👥",
        "Take breaks every hour for better focus! ⏰",
        "Ask questions - that's how we learn! ❓"
      ];

      function typeText(text) {
        return new Promise(resolve => {
          chat.textContent = "";
          chat.classList.remove('show');

          setTimeout(() => {
            chat.classList.add('show');
            let i = 0;
            startTalking();

            const interval = setInterval(() => {
              chat.textContent += text[i];
              i++;
              if (i === text.length) {
                clearInterval(interval);
                setTimeout(() => { stopTalking(); resolve(); }, 800);
              }
            }, 40);
          }, 200);
        });
      }

      function startTalking() { 
        isTalking = true; 
        bot.classList.add('isTalking'); 
      }

      function stopTalking() { 
        isTalking = false; 
        bot.classList.remove('isTalking'); 
      }

      // Eye Tracking
      document.addEventListener('mousemove', (e) => {
        sockets.forEach((socket, index) => {
          const rect = socket.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
          const dist = Math.min(10, Math.hypot(e.clientX - centerX, e.clientY - centerY) / 10);

          const x = Math.cos(angle) * dist;
          const y = Math.sin(angle) * dist;
          if (pupils[index]) {
            pupils[index].style.transform = \`translate(\${x}px, \${y}px)\`;
          }
        });
      });

      function waveGreeting() {
        if (isWaving) return;
        isWaving = true;
        bot.classList.add('isWaving');

        setTimeout(() => {
          isWaving = false;
          bot.classList.remove('isWaving');
          if (rightArm) {
            rightArm.classList.add('waveEnding');
            setTimeout(() => rightArm.classList.remove('waveEnding'), 800);
          }
        }, 2400);
      }

      async function startBot() {
        console.log("startBot called, currentState:", currentState);
        if (currentState !== 'idle') {
          console.log("Bot is not in idle state, aborting");
          return;
        }

        setTimeout(() => {
          chat.classList.add('show', 'noticeMode');
          setTimeout(async () => {
            bot.classList.add('awake');
            chat.classList.remove('noticeMode');
            currentState = 'awake';
            console.log("Bot is now awake!");

            await typeText("Hello! 👋");
            waveGreeting();

            setTimeout(async () => {
              await typeText("I'm ChatHat! 🤖");
              startLifeCycle();
            }, 1500);
          }, 1500);
        }, 1000);
      }

      function startLifeCycle() {
        setInterval(async () => {
          if (currentState === 'awake' && !isWaving && !isTalking && Math.random() > 0.6) {
            const line = handbookLines[Math.floor(Math.random() * handbookLines.length)];
            await typeText(line);
          }
        }, 10000);

        setInterval(() => {
          if (currentState === 'awake' && !isTalking) {
            bot.style.transform = \`scale(\${1 + Math.sin(Date.now() / 1500) * 0.01})\`;
          }
        }, 50);
      }

      if (bot) {
        bot.addEventListener('click', () => {
          if (currentState === 'awake' && !isTalking) {
            typeText("You clicked me! 😊");
            waveGreeting();
          }
        });
      }

      window.botIsReady = false;

      window.startChatHatBot = function() {
        console.log("startChatHatBot called from React");
        if (currentState === 'idle' && !window.botIsReady) {
          window.botIsReady = true;
          startBot();
        } else {
          console.log("Bot already started or not in idle state");
        }
      };

      console.log("Bot script initialization complete");
    `;

    const style = document.createElement('style');
    style.textContent = `
      :root {
        --bot-white: #ffffff;
        --bot-black: #1f2937;
        --bot-glow: #10b981;
        --bot-body-color: #f9fafb;
        --bot-metal-color: #6b7280;
        --bot-dark-teal: #047857;
        --danger-red: #dc2626;
      }

      #botContainer {
        position: relative;
        width: 100%;
        max-width: 500px;
        margin: 0 auto;
        min-height: 400px;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      @media (max-width: 768px) {
        #botContainer {
          min-height: 300px;
          margin-top: 0;
        }
      }

      @media (max-width: 640px) {
        #botContainer {
          min-height: 280px;
          margin-top: 0;
        }
      }

      @media (max-width: 480px) {
        #botContainer {
          min-height: 260px;
          margin-top: 0;
        }
      }

      #botChat {
        position: absolute;
        top: -90px;
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        padding: 14px 20px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.15), 0 4px 12px rgba(62, 180, 137, 0.15);
        min-width: 50px;
        max-width: 280px;
        text-align: center;
        font-weight: 600;
        color: #2d3748;
        opacity: 0;
        transform: translateY(15px) scale(0.95);
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        z-index: 20;
        white-space: pre-wrap;
        line-height: 1.5;
        border: 3px solid #e2f7f0;
        font-size: 0.9rem;
        word-break: break-word;
        overflow-wrap: break-word;
      }

      @media (max-width: 768px) {
        #botChat {
          top: -80px;
          padding: 12px 18px;
          max-width: 240px;
          font-size: 0.85rem;
        }
      }

      @media (max-width: 480px) {
        #botChat {
          top: -70px;
          padding: 10px 16px;
          max-width: 220px;
          font-size: 0.8rem;
          left: 50%;
          transform: translateX(-50%) translateY(15px) scale(0.95);
        }
      }

      #botChat.show { 
        opacity: 1; 
        transform: translateY(0) scale(1); 
        border-color: rgba(62, 180, 137, 0.3);
        background: linear-gradient(135deg, #ffffff 0%, #f0fdf9 100%);
        box-shadow: 0 12px 40px rgba(62, 180, 137, 0.25), 0 4px 16px rgba(62, 180, 137, 0.1);
      }

      @media (max-width: 480px) {
        #botChat.show {
          transform: translateX(-50%) translateY(0) scale(1);
        }
      }

      #botChat.noticeMode {
        background: linear-gradient(135deg, var(--danger-red) 0%, #b91c1c 100%);
        color: white;
        font-size: 1.8rem;
        padding: 18px 26px;
        animation: gentlePulse 1.5s infinite alternate cubic-bezier(0.68, -0.55, 0.265, 1.55);
        transform-origin: bottom center;
        border-color: rgba(255, 255, 255, 0.3);
        box-shadow: 0 15px 35px rgba(220, 38, 38, 0.4);
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        font-weight: 700;
        letter-spacing: 1px;
      }

      @keyframes gentlePulse {
        0% { 
          transform: translateY(0) scale(1); 
          box-shadow: 0 10px 25px rgba(220, 38, 38, 0.5);
        }
        100% { 
          transform: translateY(0) scale(1.08); 
          box-shadow: 0 15px 35px rgba(220, 38, 38, 0.6);
        }
      }

      @media (max-width: 768px) {
        #botChat.noticeMode {
          font-size: 1.5rem;
          padding: 16px 22px;
        }
      }

      @media (max-width: 480px) {
        #botChat.noticeMode {
          font-size: 1.3rem;
          padding: 14px 20px;
        }
      }

      .botCanvas {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        animation: gentleFloat 8s ease-in-out infinite;
        transition: all 0.3s ease;
        cursor: pointer;
        filter: drop-shadow(0 5px 15px rgba(0,0,0,0.1));
      }

      @keyframes gentleFloat {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-15px) rotate(0.5deg); }
      }

      .headWrap { position: relative; z-index: 3; transition: transform 0.3s ease; }

      .antenna {
        position: absolute; 
        width: 6px; 
        height: 35px;
        background: linear-gradient(to top, var(--bot-metal-color), #4b5563); 
        top: -25px; 
        border-radius: 4px;
        transition: all 0.5s ease;
      }

      .antenna::after {
        content: ''; 
        position: absolute; 
        top: -10px; 
        left: -5px;
        width: 16px; 
        height: 16px; 
        background: linear-gradient(145deg, var(--bot-metal-color), #4b5563); 
        border-radius: 50%;
        transition: all 0.5s ease;
      }

      .antL { left: 55px; transform: rotate(-20deg); }
      .antR { right: 55px; transform: rotate(20deg); }

      .awake .antenna {
        background: linear-gradient(to top, #10b981, #047857);
        box-shadow: 0 0 18px rgba(16, 185, 129, 0.55);
      }

      .awake .antenna::after {
        background: radial-gradient(circle, #10b981, #047857);
        box-shadow: 0 0 22px #10b981;
      }

      .head {
        width: 200px; 
        height: 160px; 
        background: linear-gradient(145deg, var(--bot-body-color), #f3f4f6);
        border-radius: 100px 100px 80px 80px;
        box-shadow: 
          inset -10px -10px 20px rgba(0,0,0,0.05), 
          inset 10px 10px 20px rgba(255,255,255,0.9),
          0 15px 30px rgba(0,0,0,0.1);
        display: flex; 
        justify-content: center; 
        align-items: center;
        border: 3px solid #e5e7eb;
      }

      @media (max-width: 768px) {
        .head {
          width: 180px;
          height: 140px;
        }
      }

      @media (max-width: 480px) {
        .head {
          width: 160px;
          height: 120px;
        }
      }

      .face {
        width: 150px; 
        height: 100px; 
        background: linear-gradient(145deg, #111827, #1f2937);
        border-radius: 50px; 
        display: flex; 
        justify-content: space-around;
        align-items: center; 
        padding: 0 15px; 
        border: 5px solid #374151;
        overflow: hidden;
        box-shadow: inset 0 0 20px rgba(0,0,0,0.5);
      }

      @media (max-width: 768px) {
        .face {
          width: 130px;
          height: 80px;
          border-radius: 40px;
        }
      }

      @media (max-width: 480px) {
        .face {
          width: 110px;
          height: 70px;
          border-radius: 35px;
          padding: 0 12px;
        }
      }

      .eyeSocket {
        width: 50px; 
        height: 50px; 
        background: #000;
        border-radius: 50%; 
        position: relative;
        display: flex; 
        justify-content: center; 
        align-items: center;
        border: 3px solid transparent; 
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        overflow: hidden;
        box-shadow: inset 0 0 20px rgba(0,0,0,0.8);
      }

      @media (max-width: 768px) {
        .eyeSocket {
          width: 45px;
          height: 45px;
        }
      }

      @media (max-width: 480px) {
        .eyeSocket {
          width: 40px;
          height: 40px;
        }
      }

      .pupil {
        width: 25px; 
        height: 25px; 
        background: transparent;
        border-radius: 50%; 
        position: absolute; 
        pointer-events: none;
        transition: transform 0.15s ease-out;
      }

      @media (max-width: 768px) {
        .pupil {
          width: 22px;
          height: 22px;
        }
      }

      @media (max-width: 480px) {
        .pupil {
          width: 20px;
          height: 20px;
        }
      }

      .happyEye {
        width: 30px; 
        height: 15px; 
        border-top: 5px solid #10b981;
        border-radius: 50% 50% 0 0; 
        display: none;
        position: absolute;
      }

      .bodyWrap { position: relative; margin-top: -20px; z-index: 2; }

      .arm {
        position: absolute; 
        width: 40px; 
        height: 80px;
        background: linear-gradient(to bottom, var(--bot-metal-color), #4b5563); 
        border-radius: 20px; 
        top: 25px;
        transform-origin: top center; 
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        box-shadow: 3px 3px 10px rgba(0,0,0,0.2);
        border: 2px solid #4b5563;
      }

      @media (max-width: 768px) {
        .arm {
          width: 35px;
          height: 70px;
        }
      }

      @media (max-width: 480px) {
        .arm {
          width: 30px;
          height: 60px;
        }
      }

      .armL { left: -35px; transform: rotate(15deg); }
      .armR { right: -35px; transform: rotate(-15deg); }

      .mainBody {
        width: 170px; 
        height: 140px; 
        background: linear-gradient(145deg, var(--bot-body-color), #f3f4f6);
        border-radius: 65px 65px 85px 85px; 
        box-shadow: 
          inset -10px -10px 20px rgba(0,0,0,0.05),
          inset 10px 10px 20px rgba(255,255,255,0.9),
          0 15px 30px rgba(0,0,0,0.1);
        display: flex; 
        justify-content: center; 
        align-items: center;
        border: 3px solid #e5e7eb;
      }

      @media (max-width: 768px) {
        .mainBody {
          width: 150px;
          height: 120px;
        }
      }

      @media (max-width: 480px) {
        .mainBody {
          width: 130px;
          height: 100px;
        }
      }

      .chestLight {
        width: 50px; 
        height: 50px; 
        background: #1f2937;
        border-radius: 50%; 
        border: 5px solid #374151;
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        position: relative;
        overflow: hidden;
      }

      @media (max-width: 768px) {
        .chestLight {
          width: 45px;
          height: 45px;
        }
      }

      @media (max-width: 480px) {
        .chestLight {
          width: 40px;
          height: 40px;
        }
      }

      .foot { 
        width: 60px; 
        height: 30px; 
        background: linear-gradient(to bottom, var(--bot-metal-color), #4b5563); 
        border-radius: 20px 20px 10px 10px; 
        box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        border: 2px solid #4b5563;
      }

      @media (max-width: 768px) {
        .foot {
          width: 50px;
          height: 25px;
        }
      }

      @media (max-width: 480px) {
        .foot {
          width: 45px;
          height: 22px;
        }
      }

      .awake .eyeSocket {
        border-color: #10b981;
        box-shadow: inset 0 0 28px rgba(16, 185, 129, 0.45),
                    0 0 28px rgba(16, 185, 129, 0.45);
      }

      .awake .pupil {
        background: radial-gradient(circle at 30% 30%, #10b981, #047857);
        box-shadow: 0 0 24px #10b981;
      }

      .awake .chestLight {
        border-color: #10b981;
        box-shadow: 0 0 35px #10b981;
        animation: softGlowPulse 3.2s infinite alternate;
      }

      @keyframes softGlowPulse { 
        0% { box-shadow: 0 0 25px rgba(16, 185, 129, 0.5); }
        100% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.7); }
      }

      .isTalking {
        animation: gentleTalk 0.55s infinite alternate;
      }

      .isWaving .armR {
        animation: gentleWave 0.6s ease-in-out infinite;
      }

      .isWaving .happyEye {
        display: block;
        border-top-color: #10b981;
        animation: happyEyeAppear 0.4s ease-out forwards;
      }

      .isWaving .pupil {
        animation: pupilHide 0.4s ease-out forwards;
      }

      @keyframes happyEyeAppear {
        0% { 
          opacity: 0;
          transform: scaleY(0);
        }
        100% { 
          opacity: 1;
          transform: scaleY(1);
        }
      }

      @keyframes pupilHide {
        0% { 
          opacity: 1;
          transform: scale(1);
        }
        100% { 
          opacity: 0;
          transform: scale(0);
        }
      }

      @keyframes gentleWave {
        0%, 100% { transform: rotate(-15deg); }
        25% { transform: rotate(-80deg); }
        50% { transform: rotate(-100deg); }
        75% { transform: rotate(-80deg); }
      }

      @keyframes eyeBlink {
        0%, 45%, 55%, 100% { opacity: 1; transform: scaleY(1); }
        50% { opacity: 0.3; transform: scaleY(0.1); }
      }

      @keyframes gentleTalk {
        0% { transform: translateY(0); }
        100% { transform: translateY(-8px); }
      }

      .waveEnding { 
        transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); 
        transform: rotate(-15deg) !important; 
      }

      .botCanvas.idle .antenna,
      .botCanvas.idle .eyeSocket,
      .botCanvas.idle .chestLight,
      .botCanvas.idle .foot {
        opacity: 0.7;
        filter: grayscale(50%);
      }

      .botCanvas.idle {
        animation: gentleFloatSleep 8s ease-in-out infinite;
      }

      @keyframes gentleFloatSleep {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
      }
    `;

    document.head.appendChild(style);

    const script = document.createElement('script');
    script.textContent = botScript;
    document.body.appendChild(script);

    console.log("Script and style injected");
    setIsLoaded(true);

    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    console.log("Bot useEffect triggered:", { botReady, isLoaded, botStarted });

    if (botReady && isLoaded && !botStarted) {
      console.log("Conditions met, starting bot...");
      setTimeout(() => {
        if (window.startChatHatBot) {
          console.log("Calling startChatHatBot...");
          window.startChatHatBot();
          setBotStarted(true);
        } else {
          console.error("startChatHatBot function not found!");
        }
      }, 300);
    }
  }, [botReady, isLoaded, botStarted]);

  return (
    <div id="botContainer" className="relative">
      <div id="botChat">!</div>

      <div className="botCanvas idle" id="botCanvas">
        <div className="headWrap">
          <div className="antenna antL"></div>
          <div className="antenna antR"></div>
          <div className="head">
            <div className="face">
              <div className="eyeSocket">
                <div className="pupil"></div>
                <div className="happyEye"></div>
              </div>
              <div className="eyeSocket">
                <div className="pupil"></div>
                <div className="happyEye"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bodyWrap">
          <div className="arm armL"></div>
          <div className="arm armR"></div>
          <div className="mainBody">
            <div className="chestLight"></div>
          </div>
        </div>

        <div className="feetWrap" style={{ display: 'flex', gap: '50px', marginTop: '-15px' }}>
          <div className="foot"></div>
          <div className="foot"></div>
        </div>
      </div>
    </div>
  );
};

// Main Component
const Main = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [botReady, setBotReady] = useState(false);
  const handbookRef = useRef(null);

  useEffect(() => {
    console.log("Main component mounted");

    const timer = setTimeout(() => {
      console.log("Loading screen timeout complete");
      setIsLoading(false);

      setTimeout(() => {
        console.log("Setting botReady to true");
        setBotReady(true);
      }, 800);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const scrollToHandbook = () => {
    if (handbookRef.current) {
      handbookRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const leftColumnItems = [
    "Institutional Background",
    "Curricular Programs",
    "Admission and Retention Policies",
    "Academic Information",
    "Management of the Office of Student Services and Affairs",
    "Rights and Responsibilities of Students",
    "Criteria for Academic Honors",
    "Library Rules and Regulations",
    "Guidelines for Internship, Educational Tour, Off-Campus Activity",
    "Policies for Drug Testing",
  ];

  const rightColumnItems = [
    "Policies on Student Discipline",
    "Campus Good Manners and Right Conduct, Student Relationships",
    "Guidelines for Student Organizations",
    "Prevention Measures Against Violence and Sanctions of Fraternities & Other Organizations",
    "Republic Acts 8049, 9165, 7877, 9262, 7610, 9710, 11313, 10627, 7277, 9442, 8972, 11166, 11036, 8371, 10931",
    "Students' Rights Against Unreasonable Search and Seizures",
    "CPSU Crime Prevention Committee",
    "School Fees",
    "CPSU Alma Mater Song",
  ];

  const features = [
    {
      icon: "⚡",
      title: "Instant Answers",
      description: "Get immediate responses to your handbook queries"
    },
    {
      icon: "🌙",
      title: "24/7 Availability",
      description: "Access information anytime, anywhere"
    },
    {
      icon: "🚀",
      title: "Lightning Fast",
      description: "Replies within seconds"
    },
    {
      icon: "🎯",
      title: "Context-Aware",
      description: "Smart responses based on your questions"
    },
    {
      icon: "📚",
      title: "Handbook-Based",
      description: "Accurate information from CPSU Handbook"
    }
  ];

  const handleImageError = (e) => {
    e.target.src = '/img/placeholder.png';
  };

  return (
    <>
      <Header />
      <div className="pt-16"></div>

      {/* Hero Section - IMPROVED mobile layout */}
      <section className="min-h-screen bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] flex items-center justify-center px-4 sm:px-6 py-4 sm:py-8">
        {isLoading && <LoadingSpinner />}

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content - Mobile first */}
          <div className="text-left space-y-3 sm:space-y-4 md:space-y-6 order-2 lg:order-1">
            <div className="relative">
              <div className="relative">
                <img
                  src="/img/cpsu.png"
                  alt="ChatHat Logo"
                  className="w-24 sm:w-32 md:w-40"   
                  loading="lazy"
                  onError={handleImageError}
                  onLoad={() => setImageLoaded(true)}
                />
              </div>
            </div>

            <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-white rounded-full shadow-sm border border-[#3eb489]/20">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] rounded-full mr-1.5 sm:mr-2 animate-pulse"></span>
              <span className="text-xs sm:text-sm font-medium text-[#3eb489]">AI Assistant Now Available</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3eb489] to-[#2d8b6d]">ChatHat</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              Your AI-powered guide to the CPSU Student Handbook. No more browsing—just chat and get instant answers!
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4">
              <Link
                to="/chat"
                className="inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] text-white font-semibold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group text-sm sm:text-base"
              >
                <span>Start Chatting</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              
              <button 
                onClick={scrollToHandbook}
                className="inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 border-2 border-[#3eb489] text-[#3eb489] font-semibold rounded-xl sm:rounded-2xl hover:bg-gradient-to-r hover:from-[#3eb489] hover:to-[#2d8b6d] hover:text-white transition-all duration-300 text-sm sm:text-base"
              >
                <span>Learn More</span>
              </button>
            </div>
          </div>

          {/* Interactive Bot Content - Shows on all screen sizes */}
          <div className="relative order-1 lg:order-2 mb-4 sm:mb-6 lg:mb-0">
            <InteractiveBot botReady={botReady} />
          </div>
        </div>
      </section>

      {/* Handbook Content Section - Improved mobile */}
      <section 
  ref={handbookRef} 
  className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#f0f9f5] via-[#e8f5ef] to-[#e6f7ef]"
>
  <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="text-center mb-10 sm:mb-12 lg:mb-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 lg:mb-5">
        Complete Handbook Coverage
      </h2>
      <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto font-medium">
        Everything from CPSU Student Handbook I & II — instantly accessible through ChatHat
      </p>
    </div>

    {/* Main content - two column layout with subtle cards */}
    <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
      {/* Part I */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 
                      shadow-lg border border-white/40 hover:shadow-xl transition-all duration-300">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] mb-6 pb-3 border-b-2 border-[#3eb489]/30 inline-block">
          Handbook Part I
        </h3>
        
        <ul className="space-y-3 sm:space-y-4">
          {leftColumnItems.map((item, index) => (
            <ContentItem key={index} item={item} index={index} />
          ))}
        </ul>
      </div>

      {/* Part II */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 
                      shadow-lg border border-white/40 hover:shadow-xl transition-all duration-300">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] mb-6 pb-3 border-b-2 border-[#3eb489]/30 inline-block">
          Handbook Part II
        </h3>
        
        <ul className="space-y-3 sm:space-y-4">
          {rightColumnItems.map((item, index) => (
            <ContentItem key={index} item={item} index={index} />
          ))}
        </ul>
      </div>
    </div>
  </div>
</section>

      {/* Features Section - Improved mobile */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
  <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
    <div className="text-center mb-12 lg:mb-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
        Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3eb489] to-[#2d8b6d]">ChatHat</span>?
      </h2>
      <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
        Your intelligent, always-available companion for the CPSU Student Handbook
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {features.map((feature, index) => (
        <div
          key={index}
          className="group relative bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 
                     hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 
                     hover:border-[#3eb489]/30 overflow-hidden"
        >
          {/* Subtle gradient background on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#3eb489]/5 to-[#2d8b6d]/5 opacity-0 
                          group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] 
                            flex items-center justify-center text-white text-2xl sm:text-3xl mb-6 
                            shadow-lg group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
              {feature.title}
            </h3>

            <p className="text-gray-600 text-base sm:text-lg">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

    <footer className="bg-gradient-to-br from-gray-900 to-gray-950 text-white pt-12 pb-10">
  <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 mb-12">
      {/* Contact Information */}
      <div className="space-y-6">
        <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] bg-clip-text text-transparent flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3eb489]/20 to-[#2d8b6d]/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-[#3eb489]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          Contact Us
        </h3>

        <div className="space-y-4">
          <a href="tel:+639173015565" className="flex items-center gap-3 text-gray-300 hover:text-[#3eb489] transition-colors">
            <span className="text-xl">📱</span>
            <span>+63 917 301 5565</span>
          </a>
          <a href="mailto:cpsu_main@cpsu.edu.ph" className="flex items-center gap-3 text-gray-300 hover:text-[#3eb489] transition-colors">
            <span className="text-xl">📧</span>
            <span>cpsu_main@cpsu.edu.ph</span>
          </a>
          <a href="https://cpsu.edu.ph" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-[#3eb489] transition-colors">
            <span className="text-xl">🌐</span>
            <span>Official Website</span>
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div className="space-y-6">
        <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] bg-clip-text text-transparent flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3eb489]/20 to-[#2d8b6d]/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-[#3eb489]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          Quick Links
        </h3>

        <div className="grid grid-cols-2 gap-3 text-gray-300">
          {["Student Portal", "Campus News", "Events", "Admissions"].map((item) => (
            <a key={item} href="#" className="hover:text-[#3eb489] transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* About & Social */}
      <div className="space-y-6">
        <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] bg-clip-text text-transparent flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3eb489]/20 to-[#2d8b6d]/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-[#3eb489]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          About ChatHat
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed">
          Developed by BSIT 4-E Batch 2022 • Central Philippines State University<br />
          Making student handbook information instantly accessible through AI.
        </p>

        <div className="flex items-center justify-center md:justify-start gap-5 mt-5">
  <a href="#" aria-label="Facebook" className="text-[#1877F2] hover:scale-110 transition-transform">
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
  </a>
  
  <a href="#" aria-label="X/Twitter" className="text-white hover:scale-110 transition-transform">
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  </a>
  
  <a href="#" aria-label="LinkedIn" className="text-[#0A66C2] hover:scale-110 transition-transform">
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-1.337-.029-3.058-1.867-3.058-1.867 0-2.152 1.459-2.152 2.966v5.696h-3v-11h2.882v1.509h.039c.401-.757 1.381-1.557 2.837-1.557 3.033 0 3.597 1.997 3.597 4.597v6.451z"/></svg>
  </a>
  
  <a href="#" aria-label="YouTube" className="text-[#FF0000] hover:scale-110 transition-transform">
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
  </a>
</div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="pt-8 border-t border-gray-800/50 text-center md:text-left">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
        <div className="flex items-center gap-3">
          <img src="/img/icon.png" alt="ChatHat" className="h-8 w-8" />
          <span>CPSU ChatHat AI Assistant</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
          <span>© {new Date().getFullYear()} Central Philippines State University</span>
          <span className="text-[#3eb489] font-medium">
            Made with ❤️ by BSIT 4-E • Batch 2022
          </span>
        </div>
      </div>
    </div>
  </div>
</footer>
    </>
  );
};

export default Main;