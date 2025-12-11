import SkillCard from '@/components/SkillCard';

export default function About() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    },
    {
      category: 'Tools & Platforms',
      skills: ['Git', 'Docker', 'VS Code', 'Vercel', 'AWS'],
    },
    {
      category: 'Soft Skills',
      skills: ['Problem Solving', 'Communication', 'Team Collaboration', 'Project Management'],
    },
  ];

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-gray-800 mb-8">About Me</h1>
        <p className="text-xl text-gray-600 leading-8 mb-6">
          Hi! I'm a passionate full-stack developer with over 5 years of experience building web applications.
          I specialize in creating intuitive, user-friendly interfaces and robust backend systems.
        </p>
        <p className="text-xl text-gray-600 leading-8">
          My journey in tech started with a curiosity about how things work, which evolved into a career
          dedicated to solving complex problems and creating elegant solutions. I love learning new technologies
          and staying up-to-date with industry best practices.
        </p>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <p className="text-gray-600">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">30+</div>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-600 mb-2">5+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">15+</div>
              <p className="text-gray-600">Technologies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">My Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <SkillCard key={index} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Experience</h2>
          <div className="space-y-8">
            {[
              {
                title: 'Senior Full-Stack Developer',
                company: 'Tech Company Inc.',
                duration: '2023 - Present',
                description: 'Led development of multiple high-traffic web applications using Next.js and Node.js',
              },
              {
                title: 'Full-Stack Developer',
                company: 'Digital Solutions Ltd.',
                duration: '2021 - 2023',
                description: 'Built and maintained React applications with a focus on user experience and performance',
              },
              {
                title: 'Junior Developer',
                company: 'StartUp Co.',
                duration: '2019 - 2021',
                description: 'Developed frontend features and contributed to backend API development',
              },
            ].map((job, index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-6 py-4">
                <h3 className="text-2xl font-bold text-gray-800">{job.title}</h3>
                <p className="text-blue-600 font-semibold">{job.company}</p>
                <p className="text-gray-500 text-sm mb-3">{job.duration}</p>
                <p className="text-gray-600">{job.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">Education</h2>
          <div className="space-y-8">
            {[
              {
                degree: 'Bachelor of Science in Computer Science',
                school: 'University of Technology',
                year: '2019',
              },
              {
                degree: 'Web Development Bootcamp',
                school: 'Online Learning Platform',
                year: '2018',
              },
            ].map((edu, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 border-l-4 border-purple-600">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{edu.degree}</h3>
                <p className="text-gray-600 mb-1">{edu.school}</p>
                <p className="text-gray-500 text-sm">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
