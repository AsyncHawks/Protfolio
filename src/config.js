const config = {
  site: {
    name: 'Abdul Ahad',
    role: 'Software Engineer',
    welcomeLabel: 'Welcome',
    tagline:
      'Software Engineer crafting elegant solutions across web, mobile, and emerging technologies.'
  },
  links: {
    email: 'ahada1249@gmail.com',
    whatsapp: 'https://wa.me/923014998199',
    linkedin: 'https://www.linkedin.com/in/abdul-ahad9009/',
    github: 'https://github.com/AsyncHawks',
    resume: '/Abdul Ahad -RESUME.pdf'
  },
  about: {
    introParagraphs: [
      "I'm a passionate software engineer with a deep interest in creating elegant, scalable solutions. With hands-on experience in web development, backend systems, and emerging technologies, I enjoy tackling complex challenges and turning ideas into reality.",
      "I'm driven by continuous learning, clean code principles, and building products that make a real impact. When I'm not coding, you'll find me exploring new technologies, contributing to open-source, or sharing knowledge with the community."
    ]
  },
  skills: {
    groups: [
      ['Tailwind CSS', 'SCSS', 'HTML5','React',],
      ['Python','Django','Django Rest Frame Work'],
      ['PostgreSQL', 'Firebase'],
      // ['Tailwind CSS', 'SCSS', 'HTML5'],
      ['Git', 'Docker', 'AWS','GitHub'],
      ['JavaScript', 'Fast APIs', 'REST APIs']
    ]
  },
  services: [
    {
      title: 'Frontend Development',
      description: 'Building responsive, interactive UIs with modern frameworks',
      tech: ['React', 'Tailwind CSS', 'JavaScript']
    },
    {
      title: 'Backend Development',
      description: 'Scalable server architectures and robust APIs',
      tech: ['Django', 'REST APIs', 'PostgreSQL']
    },
    {
      title: 'Full-Stack Solutions',
      description: 'End-to-end application development from database to UI',
      tech: ['Django Rest Frame Work', 'Postgres', 'Docker', 'AWS']
    },
    {
      title: 'AI Integration',
      description: 'Incorporating AI/ML capabilities into applications',
      tech: ['OpenAI Sdk', 'Gemini Sdk', 'TensorFlow', 'LLMs']
    },
    {
      title: 'DevOps & Deployment',
      description: 'CI/CD pipelines, containerization, and cloud infrastructure',
      tech: ['Docker', 'GitHub Actions', 'AWS', 'Vercel']
    }
  ],
  projects: [
    {
      title: 'NEMO – Autonomous AI-Powered Personal Assistant Robot.',
      description:
        'Built an autonomous AI assistant powered by LLMs (LLaMA 3, Mistral, Gemini) with real-time interaction, RAG-based memory, and multimodal capabilities. Integrated vision, translation, scheduling, and navigation features, optimized for edge deployment on Raspberry Pi 5 using Python (FastAPI/Flask).',
      image: 'NEMO Showcase.png',
      link: 'https://www.linkedin.com/posts/abdul-ahad9009_wrapping-up-my-bs-journey-with-something-activity-7386401280342261760-1RXU?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEZykhgBPndyO-NBVhJ9HF8VwciNNXHR2Vc'
    },
    {
      title: 'Lead Generator App',
      description:
        'A Flask-based lead generation tool that extracts emails from websites using file uploads (TXT, CSV, XLSX), direct URL input, or location-based keyword search. Displays results on a dashboard and allows downloading as Excel. Ideal for marketers, freelancers, and businesses seeking potential client leads.',
      image: 'Lead Gen Showcase.png',
      link: 'https://github.com/AsyncHawks'
    },
    {
      title: 'Furniture E-Commerce Website',
      description:
        'A full-stack Furniture E-Commerce platform using React for a dynamic frontend and Django with Django REST Framework for backend services. The project follows RESTful architecture, enabling efficient data communication, scalable API design, and a smooth user experience.',
      image: 'Furniture mockup.png',
      link: 'https://github.com/AsyncHawks'
    },
    {
      title: 'Smart AI Toolkit',
      description:
        'This project is a collection of AI-powered tools bundled into a Django web application. It includes features for face recognition in a photo gallery, image generation from text prompts, text-to-speech conversion, and story generation with PDF download.',
      image: 'Screenshot2.png',
      link: 'https://veriguard101.netlify.app'
    },
    {
      title: 'Resume builder web app',
      description:
        'A full dynamic resume builder with templates, live preview, and PDF export. Provide admin dashboard to manage your templates and resume.',
      image: 'Screenshot3.png',
      link: 'https://resumego.netlify.app'
    },
    {
      title: 'Link in bio app',
      description:
        'A fun JavaScript-based link in bio app to store all your important links in one place. Must to have for your social media accounts.',
      image: 'Screenshot4.png',
      link: 'https://millionlinks.netlify.app'
    }
  ],
  projectStats: [
    { value: '10+', label: 'Happy Clients' },
    { value: '25+', label: 'Projects Delivered' },
    { value: '3+', label: 'Years of Experience' }
  ],
  theme: {
    bg1: '#000000',
    bg2: '#000000',
    primary: '#38a3ff',
    primary2: '#60b8ff',
    whatsapp: '#25D366',
    linkedin: '#0077B5',
    github: '#6e6e6e',
    email: '#ff3b30',
    textPrimary: '#ffffff',
    textSecondary: '#cbd5e1',
    textTertiary: '#94a3b8'
  }
};

export default config;

