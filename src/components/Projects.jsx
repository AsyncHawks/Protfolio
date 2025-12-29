import React from 'react';
import { motion } from 'framer-motion';
import { HiExternalLink } from 'react-icons/hi';
import config from '../config';

const projects = config.projects;
const projectStats = config.projectStats;

const ProjectCard = ({ project }) => {
    return (
        <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-lg hover:border-white/30 hover:bg-white/10 transition-all duration-300"
        >
            {/* Project Image */}
            <div className="w-full h-40 sm:h-48 md:h-56 overflow-hidden">
                <img
                    src={project.image && project.image.startsWith('/') ? project.image : `/${project.image}`}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-2">
                <h3 className="text-white font-bold text-lg flex items-center justify-between">
                    {project.title}
                    <HiExternalLink className="w-5 h-5 text-white/70 group-hover:text-white" />
                </h3>

                <p className="text-white/70 text-sm leading-relaxed">
                    {project.description}
                </p>
            </div>
        </motion.a>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-20 md:py-32 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto text-center space-y-4 mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">Projects</h2>
                    <p className="text-lg text-white/60">A collection of some of my recent work every build includes a polished live experience.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
                    {projectStats.map((stat) => (
                        <div
                            key={stat.label}
                            className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                        >
                            <div className="text-3xl font-bold text-white">{stat.value}</div>
                            <div className="text-sm uppercase tracking-wide text-white/60 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
