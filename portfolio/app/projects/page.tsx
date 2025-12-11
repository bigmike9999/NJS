import ProjectCard from '@/components/ProjectCard';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with product catalog, shopping cart, and payment integration.',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'MongoDB', 'Tailwind CSS'],
      link: 'https://github.com',
      image: '🛒',
    },
    {
      title: 'Project Management App',
      description: 'Collaborative project management tool with real-time updates and team collaboration features.',
      technologies: ['React', 'Firebase', 'Socket.io', 'Material-UI'],
      link: 'https://github.com',
      image: '📋',
    },
    {
      title: 'Social Media Analytics Dashboard',
      description: 'Analytics dashboard for tracking social media metrics with data visualization and reporting.',
      technologies: ['Next.js', 'Chart.js', 'PostgreSQL', 'Node.js'],
      link: 'https://github.com',
      image: '📊',
    },
    {
      title: 'Weather Application',
      description: 'Real-time weather application with location-based forecasts and interactive maps.',
      technologies: ['React', 'OpenWeather API', 'Leaflet.js', 'Axios'],
      link: 'https://github.com',
      image: '🌦️',
    },
    {
      title: 'Blog Platform',
      description: 'Content management system for blogging with markdown support and SEO optimization.',
      technologies: ['Next.js', 'MDX', 'Tailwind CSS', 'Vercel'],
      link: 'https://github.com',
      image: '📝',
    },
    {
      title: 'Task Management System',
      description: 'Productivity tool for managing tasks with categories, priorities, and progress tracking.',
      technologies: ['React', 'Redux', 'Express', 'SQLite'],
      link: 'https://github.com',
      image: '✅',
    },
  ];

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">My Projects</h1>
        <p className="text-xl text-gray-600">
          Here are some of the projects I've built. Each one demonstrates my skills in different areas of web development.
        </p>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Want to Collaborate?</h2>
          <p className="text-xl mb-8 opacity-90">
            I'm open to freelance projects and full-time opportunities.
          </p>
          <a
            href="mailto:your.email@example.com"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
}
