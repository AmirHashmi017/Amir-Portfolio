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
        'Develop scalable full-stack applications using TypeScript, Node.js, Express.js, React, Next.js, and MongoDB for US-based clients.',
        'Build AI-powered solutions with LLMs, LangChain, LangGraph, LangSmith, MCP, RAG, and AI agents.',
        'Develop financial-services platforms integrating QuickBooks Online, Stripe, and Gusto for financial analytics, dashboards, forecasting, reporting, and AI-driven insights.',
        'Integrate business platforms including HubSpot, Salesforce, and Monday.com, and implement n8n automation workflows using LLMs, vector databases, OCR, voice AI, and web scraping.',
      ],
    },
    {
      role: 'Full Stack AI Engineer',
      company: 'Devanics',
      location: 'Lahore, Pakistan',
      startDate: '2021-07-01',
      endDate: '2024-06-30',
      achievements: [
        'Built and maintained 5 full-stack applications and modules using TypeScript, Node.js, Express.js, React, Next.js, and MongoDB (NoSQL).',
        'Designed and implemented RESTful APIs, backend services, authentication systems, and reusable frontend components.',
        'Engineered 3 AI agent and RAG-based systems using LLMs, LangChain, LangGraph, LangSmith, and MCP, implementing agentic workflows and persistent memory.',
        'Automated business systems with n8n, integrating LLMs, vector databases, OCR, voice AI, and web scraping tools.',
        'Contributed across the full software development lifecycle, from feature planning and API integration to debugging, testing, and deployment.',
      ],
    },
    {
      role: 'Web Developer',
      company: 'SincSol',
      location: 'Lahore, Pakistan',
      startDate: '2019-09-01',
      endDate: '2021-11-30',
      achievements: [
        'Developed 2+ web applications using C#, ASP.NET Core Razor Pages, JavaScript, and PostgreSQL.',
        'Integrated backend functionality and database logic across 5 application modules.',
        'Partnered with a 3-person development team to improve responsive user interfaces using React, HTML5, and CSS.',
      ],
    },
    {
      role: 'Teaching Assistant',
      company: 'University of Engineering and Technology, Lahore',
      location: 'Lahore, Pakistan',
      startDate: '2019-09-01',
      endDate: '2020-05-31',
      achievements: [
        'Mentored 30+ students and led 15+ laboratory sessions in Programming Fundamentals and Object-Oriented Programming.',
        'Guided 30+ students through debugging, assignments, and technical problem-solving using C#, C++, Python, and SQL.',
      ],
    },
    {
      role: 'Web Development Intern',
      company: 'Ustadam',
      location: 'Lahore, Pakistan',
      startDate: '2019-06-01',
      endDate: '2019-08-31',
      achievements: [
        'Created 15 dynamic web pages and backend functionality using ASP.NET Core Razor Pages and Microsoft SQL Server.',
        'Delivered functionality across 2+ application modules.',
        'Built 2 desktop utilities using C# and Windows Forms.',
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
