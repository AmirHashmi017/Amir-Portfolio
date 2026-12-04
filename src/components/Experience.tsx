import { Calendar } from 'lucide-react';

const Experience = () => {
  const calculateDuration = (startDate: string, endDate?: string) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();

    let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    if (end.getDate() < start.getDate()) months--; // Adjust if current day is before start day in month

    // Add 1 to count the starting month as well (e.g., June to July is 2 months of work)
    months = Math.max(1, months + 1);

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    let durationStr = '';
    if (years > 0) {
      durationStr += `${years} yr${years > 1 ? 's' : ''}`;
      if (remainingMonths > 0) durationStr += ` ${remainingMonths} mo${remainingMonths > 1 ? 's' : ''}`;
    } else {
      durationStr += `${remainingMonths} mo${remainingMonths > 1 ? 's' : ''}`;
    }

    const formatDate = (date: Date) => {
      return date.toLocaleString('default', { month: 'short', year: 'numeric' });
    };

    return `${formatDate(start)} - ${endDate ? formatDate(end) : 'Present'} · ${durationStr}`;
  };

  const experiences = [
    {
      role: 'Full Stack AI Engineer',
      company: 'Techmanion',
      location: 'Lahore, Pakistan',
      startDate: '2024-07-01',
      isPresent: true,
      achievements: [
        'Own the backend and AI layer of a financial-insights platform for US businesses, combining QuickBooks, Stripe, Gusto, and Deel data into one reporting pipeline so owners see revenue, expenses, and net income in one place. About 200 businesses have onboarded so far.',
        'Designed and shipped AI agents and RAG systems with LangChain, LangGraph, and MCP, including persistent memory and human-in-the-loop review, so AI output is reliable enough for production.',
        'Delivered HubSpot, Salesforce, and Monday.com integrations and n8n automations (OCR, voice AI, and web scraping) for US clients, removing 15 hours of manual work per week.',
      ],
    },
    {
      role: 'Senior Software Engineer (Contract)',
      company: 'Turing',
      location: 'Remote',
      startDate: '2023-07-01',
      endDate: '2024-06-30',
      achievements: [
        'Built an end-to-end automated hiring system in Python and FastAPI that turns a job description into a published job post, shortlists CVs with LLMs, and sends candidate updates automatically, cutting manual screening time by 70%.',
        'Took ownership of AI-usage cost control on GitHub Copilot Enterprise, building tooling to allocate and track usage credits across 100+ users through cost centers, giving leadership per-team visibility and reducing unused spend by 25%.',
        'Designed and maintained production FastAPI services with authentication, async processing, and 85%+ Pytest coverage, keeping releases stable through rapid iteration.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Devanics',
      location: 'Lahore, Pakistan',
      startDate: '2021-07-01',
      endDate: '2023-06-30',
      achievements: [
        'Delivered full-stack modules for a construction-management platform, building TypeScript backend services and React/Next.js interfaces that contractors use to manage projects end to end.',
        "Architected the backend of a traders' community platform, designing Express.js/TypeScript APIs and optimizing queries to cut average API response time by 30%.",
        'Built and maintained 5 production applications, standardizing JWT authentication and a reusable component library that sped up new feature delivery by 25%.',
      ],
    },
    {
      role: 'Associate Software Engineer',
      company: 'SincSol',
      location: 'Lahore, Pakistan',
      startDate: '2019-09-01',
      endDate: '2021-11-30',
      achievements: [
        'Shipped 2 web applications end to end in C#, ASP.NET Core Razor Pages, JavaScript, and PostgreSQL, taking each from requirements through to release.',
        'Owned backend functionality and database logic across 5 application modules, designing the database schemas and writing the queries that power each feature.',
        'Worked in a 3-person team to rebuild the user interface with React, HTML5, and CSS, making the applications fully responsive and reducing page load times by 35%.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border"></div>

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-12 `}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background animate-pulse-glow"></div>

                <div className={`bg-card rounded-xl p-6 shadow-lg border border-border card-hover ${index % 2 === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right'
                  }`}>
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm font-semibold">{calculateDuration(exp.startDate, exp.endDate)}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-primary font-semibold mb-2">{exp.company}</p>
                  <p className="text-sm text-muted-foreground mb-3">{exp.location}</p>

                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-2">
                        <span className="text-primary mt-1">▸</span>
                        <span className="text-sm text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
