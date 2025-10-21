interface Project {
  title: string;
  description: string;
  tech: string;
  github: string;
}

export default function ProjectsPage(): JSX.Element {
  const projects: Project[] = [
    {
      title: 'Fitness & Nutrition Tracker App',
      description: 'Full-stack app to track workouts and meals with real-time API integration.',
      tech: 'Swift, Xcode, HealthKit',
      github: 'https://github.com/yourusername/fitness-tracker',
    },
    {
      title: 'Alexa Skill for Amazon Audible',
      description: 'Cloud-based Alexa skill using AWS Lambda and DynamoDB.',
      tech: 'AWS Lambda, DynamoDB, Node.js',
      github: 'https://github.com/yourusername/audible-alexa-skill',
    },
    {
      title: 'Stock Portfolio Analyzer',
      description: 'Python dashboard evaluating real-time stock portfolio performance.',
      tech: 'Python, yFinance, Alpha Vantage, Pandas',
      github: 'https://github.com/yourusername/stock-portfolio-analyzer',
    },
  ];

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold mb-4">Projects</h2>
      {projects.map((proj) => (
        <div key={proj.title} className="bg-white p-4 rounded shadow">
          <h3 className="text-xl font-semibold">{proj.title}</h3>
          <p>{proj.description}</p>
          <p className="italic">Tech: {proj.tech}</p>
          <a href={proj.github} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      ))}
    </section>
  );
}
