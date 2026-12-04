import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, ArrowUp, ArrowDown, Mail, Award, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm Amir's assistant. How can I help you today?",
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition(prev => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY
      }));
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const quickResponses: Record<string, string> = {
    skills: "Amir's technical skills include Generative & Agentic AI with LangChain, LangGraph and LangSmith (95%), the MERN stack (92%), Python & Machine Learning (90%), Deep Learning & NLP (87%), AI Automation with n8n (90%), RESTful API Development (90%), Databases like MongoDB, SQL and PostgreSQL (88%), DSA (92%), OOP (94%), and Git, Docker & AWS (85%). Soft skills include Leadership, Communication, Problem Solving, and Strategic Planning.",
    experience: "Amir has 6+ years of professional experience:\n\n1. **Full Stack AI Engineer at Techmanion** (Lahore, July 2024 – Present) - Owns the backend and AI layer of a financial-insights platform that combines QuickBooks, Stripe, Gusto, and Deel. About 200 businesses have onboarded. Also ships LangChain, LangGraph, and MCP agents, plus HubSpot, Salesforce, Monday.com, and n8n automations that remove 15 hours of manual work per week.\n\n2. **Senior Software Engineer (Contract) at Turing** (Remote, July 2023 – June 2024) - Built an automated hiring system in Python and FastAPI that cut manual screening time by 70%, owned GitHub Copilot Enterprise cost control for 100+ users (25% less unused spend), and maintained production FastAPI services with 85%+ Pytest coverage.\n\n3. **Software Engineer at Devanics** (Lahore, July 2021 – June 2023) - Delivered full-stack modules for a construction-management platform, architected a traders' community backend (30% faster APIs), and maintained 5 production applications with JWT auth and a reusable component library (25% faster feature delivery).\n\n4. **Associate Software Engineer at SincSol** (Lahore, Sep 2019 – Nov 2021) - Shipped 2 web applications in C#, ASP.NET Core, JavaScript, and PostgreSQL, owned backend and database logic across 5 modules, and helped rebuild the UI in React, cutting page load times by 35%.",
    projects: "Navigate to the Projects section to see Amir's featured work: LedgerIQ, Schesti, Vorame, AI-powered hiring automation, Volvox, an MCP server with agentic workflows, n8n automation systems, an airline ticket site, and a network-security machine learning project.",
    contact: "You can reach Amir at:\n📧 Email: amirhashmi017@gmail.com\n📱 Phone: +92 328 4136880\n📍 Location: Lahore, Pakistan\n💼 LinkedIn: linkedin.com/in/amirhashmi017\n💻 GitHub: github.com/amirhashmi017",
    resume: "Amir is a Full-Stack AI Engineer with 6+ years of experience specializing in scalable full-stack applications, generative AI, agentic systems, RAG pipelines, and workflow automation with TypeScript, MERN, Python, FastAPI, LangChain, LangGraph, MCP, and n8n.",
    about: "Amir Hashmi is a Full-Stack AI Engineer with 6+ years of software engineering experience, currently working at Techmanion. He builds scalable full-stack applications, LLM-powered products, RAG pipelines, and multi-agent systems, with DevOps experience across AWS, Google Cloud, Docker, and CI/CD.",
    certifications: "Amir's certifications include the ML, Deep Learning & NLP Bootcamp, Google AI Essentials, Maximize Productivity With AI Tools, Prompt Engineering, and HackerRank certificates in Python, JavaScript, C# and SQL.",
    education: "Amir earned a Bachelor of Science in Computer Science at the University of Engineering and Technology (UET) Lahore, with coursework in AI and machine learning, data structures and algorithms, object-oriented programming, and database systems. He also completed an Intermediate in Computer Sciences (ICS) at Punjab Group of Colleges, Lahore.",
    techmanion: "Amir currently works as a Full Stack AI Engineer at Techmanion in Lahore. He owns the backend and AI layer of a financial-insights platform that combines QuickBooks, Stripe, Gusto, and Deel for about 200 businesses, and ships AI agents, RAG systems, and n8n automations for US clients.",
    turing: "At Turing (Remote, July 2023 – June 2024), Amir worked as a Senior Software Engineer on contract. He built an automated hiring system in Python and FastAPI that cut manual screening by 70%, owned GitHub Copilot Enterprise usage tracking for 100+ users, and maintained production FastAPI services with 85%+ Pytest coverage.",
    devanics: "At Devanics in Lahore (July 2021 – June 2023), Amir worked as a Software Engineer. He delivered full-stack modules for a construction-management platform, architected a traders' community backend that cut API response time by 30%, and maintained 5 production applications with shared JWT authentication and a reusable component library.",
    sincsol: "At SincSol in Lahore (Sep 2019 – Nov 2021), Amir worked as an Associate Software Engineer. He shipped 2 web applications in C#, ASP.NET Core Razor Pages, JavaScript, and PostgreSQL, owned backend and database logic across 5 modules, and helped a 3-person team rebuild the UI in React, reducing page load times by 35%.",
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simple keyword matching for responses
    let botResponse = "I'm here to help! You can ask me about Amir's skills, experience, projects, education, certifications, or how to get in touch.";

    const lowerInput = inputValue.toLowerCase();
    
    // Check for specific responses
    Object.keys(quickResponses).forEach((key) => {
      if (lowerInput.includes(key)) {
        botResponse = quickResponses[key];
      }
    });

    // Navigate to sections with confirmation
    const sections = ['home', 'about', 'projects', 'experience', 'education', 'skills', 'contact'];
    let navigated = false;
    
    sections.forEach((section) => {
      if (lowerInput.includes(section)) {
        botResponse = `Navigating to ${section} section...`;
        navigated = true;
        setTimeout(() => {
          scrollToSection(section);
        }, 500);
      }
    });

    // Special navigation commands
    if (lowerInput.includes('top') || lowerInput.includes('beginning')) {
      botResponse = 'Scrolling to the top...';
      navigated = true;
      setTimeout(() => scrollToTop(), 500);
    }

    if (lowerInput.includes('bottom') || lowerInput.includes('end') || lowerInput.includes('footer')) {
      botResponse = 'Scrolling to the bottom...';
      navigated = true;
      setTimeout(() => scrollToBottom(), 500);
    }

    if (lowerInput.includes('certification') && !navigated) {
      botResponse = quickResponses.certifications + '\n\nNavigating to Skills section...';
      setTimeout(() => scrollToSection('skills'), 500);
    }

    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Draggable Chat Button */}
      <div
        ref={dragRef}
        className="fixed z-50"
        style={{
          bottom: `${24 - position.y}px`,
          right: `${24 - position.x}px`,
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
      >
        <div className="relative">
          <div
            onMouseDown={() => setIsDragging(true)}
            className="absolute -top-2 -left-2 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing hover:bg-primary/30 transition-colors"
          >
            <GripVertical className="h-4 w-4 text-primary" />
          </div>
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg hover:scale-110 transition-all duration-300 glow-cyan ${
              isOpen ? 'rotate-90' : ''
            }`}
          >
            {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="fixed z-50 w-96 max-w-[calc(100vw-3rem)] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden animate-scale-in"
          style={{
            bottom: `${96 - position.y}px`,
            right: `${24 - position.x}px`
          }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4">
            <h3 className="text-lg font-bold text-background">Portfolio Assistant</h3>
            <p className="text-sm text-background/80">Ask me anything about Amir</p>
          </div>

          {/* Messages */}
          <ScrollArea className="h-96 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Quick Actions */}
          <div className="p-3 bg-muted/50 border-t border-border">
            <div className="flex flex-wrap gap-2 mb-3">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => scrollToTop()}
                className="text-xs"
              >
                <ArrowUp className="h-3 w-3 mr-1" />
                Top
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => scrollToBottom()}
                className="text-xs"
              >
                <ArrowDown className="h-3 w-3 mr-1" />
                Bottom
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => scrollToSection('contact')}
                className="text-xs"
              >
                <Mail className="h-3 w-3 mr-1" />
                Contact
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => scrollToSection('skills')}
                className="text-xs"
              >
                <Award className="h-3 w-3 mr-1" />
                Certifications
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => scrollToSection('skills')}
                className="text-xs"
              >
                Skills
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => scrollToSection('education')}
                className="text-xs"
              >
                Education
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => scrollToSection('experience')}
                className="text-xs"
              >
                Experience
              </Button>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 bg-background"
            />
            <Button
              onClick={handleSend}
              size="icon"
              className="bg-primary hover:bg-primary/90"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
