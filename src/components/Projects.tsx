import {
  Plane,
  ShieldCheck,
  Brain,
  Server,
  Zap,
  HardHat,
  TrendingUp,
  UserCheck,
  LineChart,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      title: 'LedgerIQ – AI-Powered Financial Insights Platform',
      category: 'Professional Project, Techmanion',
      description: 'Businesses keep financial data in QuickBooks, Stripe, Gusto, and Deel. LedgerIQ brings revenue, expenses, and net income into one view with AI reports and forecasts. I built the APIs, integrations, and forecasting workflows used by 200 businesses.',
      icon: LineChart,
      tags: ['MERN Stack', 'QuickBooks', 'Stripe', 'AI Forecasting'],
      color: 'from-primary to-primary/60',
    },
    {
      title: 'Schesti – Construction Management Platform',
      category: 'Professional Project, Devanics',
      description: 'Contractors were running jobs across scattered tools. Schesti keeps a construction project in one place. I built the TypeScript services and responsive React and Next.js screens, then shipped each core module from API design through to production.',
      icon: HardHat,
      tags: ['TypeScript', 'React', 'Next.js', 'Full-Stack'],
      color: 'from-primary to-primary/60',
    },
    {
      title: 'Vorame – Traders Community Platform',
      category: 'Professional Project, Devanics',
      description: 'Vorame is where traders connect, share trade ideas, and follow the market discussion in one place. I architected the TypeScript and Express.js backend, built dynamic React screens, and tuned the APIs to cut the average response time by 30 percent.',
      icon: TrendingUp,
      tags: ['TypeScript', 'Express.js', 'React', 'REST APIs'],
      color: 'from-primary to-primary/60',
    },
    {
      title: 'AI-Powered Hiring Automation',
      category: 'Professional Project, Turing',
      description: 'Recruiters were writing posts, reading CVs, and updating candidates by hand. It publishes a role, ranks applicants with AI, and keeps them updated. I built the Python and FastAPI backend with LangGraph, cutting manual screening time by 70 percent.',
      icon: UserCheck,
      tags: ['LangGraph', 'LangChain', 'LLMs', 'AI Automation'],
      color: 'from-primary to-primary/60',
    },
    {
      title: 'Volvox – Generative & Agentic AI System',
      category: 'Generative & Agentic AI',
      description: 'Volvox is a RAG system where multiple agents plan, retrieve, and act together, with memory and human approval. I designed the LangGraph architecture, vector retrieval, and MCP tools, and traced every run in LangSmith to improve its output quality.',
      icon: Brain,
      tags: ['LangChain', 'FAISS', 'RAG', 'Next.js', 'FastAPI', 'Gemini 2.5', 'PWA'],
      color: 'from-primary to-primary/60',
      liveUrl: "https://volvox-alpha-frontend-suit.vercel.app",
      githubUrl: "https://github.com/AmirHashmi017/Volvox-Backend"
    },
    {
      title: 'MCP Server & Agentic Workflows',
      category: 'Generative & Agentic AI',
      description: 'This platform automates research, analysis, and business proposals through agentic workflows. I connected Volvox, Smart Research Answering, Innoscope, and Kickstart through an MCP server and LangGraph so agents still can work across those systems.',
      icon: Server,
      tags: ['Agentic AI', 'LangGraph', 'LangSmith', 'MCP Server', 'RAG', 'Python', 'FastAPI', 'Next.js'],
      color: 'from-primary to-primary/60',
      liveUrl: 'https://research-mcp-frontend-suit-alpha.vercel.app',
      githubUrl: "https://github.com/AmirHashmi017/MCP-Server-And-LangGraph-Agent"
    },
    {
      title: 'AI Automation Systems – n8n Workflows',
      category: 'AI Automation',
      description: 'This suite of 10 or more automations covers search, OCR, voice agents, scraping, plus workspace bots. I designed each n8n workflow end to end with LLMs, vector databases, and third-party APIs, saving teams around 15 hours of manual work each week.',
      icon: Zap,
      tags: ['AI Automation', 'n8n', 'LLMs', 'Web Scraping', 'Voice AI', 'Slack Bot', 'Google Workspace'],
      color: 'from-primary to-primary/60',
      githubUrl: "https://github.com/AmirHashmi017/Generative-And-Agentic-AI"
    },
    {
      title: 'Airline Tickets Dropshipping Website',
      category: 'Website',
      description: 'This dropshipping site lets customers search and book airline tickets online. I built it on the MERN stack, connected Duffel APIs for live flight booking, and added Stripe so each payment runs in the same checkout flow from the search to a ticket.',
      icon: Plane,
      tags: ['MERN', 'REST APIs', 'SQL', 'Third Party APIs', 'Postman', 'Git'],
      color: 'from-primary to-primary/60',
      githubUrl: "https://github.com/AmirHashmi017/vercel-deployment",

    },
    {
      title: 'Network Security Website Classification',
      category: 'Machine Learning Project',
      description: 'This machine learning system predicts whether a website is malicious or safe. I built the full pipeline, from exploratory analysis and feature engineering through model training, then applied MLOps so the classifier can run reliably in production.',
      icon: ShieldCheck,
      tags: ['Machine Learning', 'FAST APIs', 'scikit-learn', 'EDA', 'Feature Engineering', 'AWS'],
      color: 'from-primary to-primary/60',
      githubUrl: "https://github.com/AmirHashmi017/Network-Security-Machine-Learning-Project"
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group flex h-full flex-col bg-card border-border hover:border-primary transition-all duration-300 card-hover overflow-hidden"
            >
              <CardHeader>
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon className="h-8 w-8 text-background" />
                </div>
                <CardTitle className="min-h-[4.5rem] leading-snug group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-sm font-semibold text-primary">
                  {project.category}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="text-muted-foreground min-h-[7.5rem]">{project.description}</p>
                <div className="mt-4 flex min-h-[4.5rem] flex-wrap content-start gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              {(project.liveUrl || project.githubUrl) && (
                <CardFooter className="mt-auto gap-2">
                  {project.liveUrl ? (
                    <div className="flex w-full gap-2">
                      <Button asChild className="flex-1">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                          Live Project
                        </a>
                      </Button>
                      <Button asChild variant="outline" className="flex-1 bg-muted/50 hover:bg-muted text-foreground hover:text-foreground">
                        <a href={project.githubUrl ?? '#'} target="_blank" rel="noreferrer noopener">
                          GitHub Code
                        </a>
                      </Button>
                    </div>
                  ) : (
                    <Button asChild className="w-full">
                      <a href={project.githubUrl ?? '#'} target="_blank" rel="noreferrer noopener">
                        View GitHub Code
                      </a>
                    </Button>
                  )}
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
