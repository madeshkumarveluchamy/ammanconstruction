import React, { useState } from 'react';
import ProjectsHero from './projects/ProjectsHero';
import ProjectsSignatureSpotlight from './projects/ProjectsSignatureSpotlight';
import ProjectsPortfolioGrid from './projects/ProjectsPortfolioGrid';
import ProjectsAssurance from './projects/ProjectsAssurance';
import ProjectDetailModal from './projects/ProjectDetailModal';
import PreFooterNewsletter from './PreFooterNewsletter';
import { projectsList } from './projects/projectsData';

/**
 * Full Projects Page following the architectural portfolio layout and
 * visual language of the Home, About, Services, and Contact pages.
 */
export default function ProjectsPage({ onBookCall }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const flagshipProjects = [
    projectsList[0],
    projectsList[1],
    projectsList[2],
    projectsList[5],
  ];

  return (
    <div className="projects-page">
      <ProjectsHero />

      <ProjectsSignatureSpotlight
        projects={flagshipProjects}
        onOpenDetail={(project) => setSelectedProject(project)}
        onBookSimilar={(serviceName) => onBookCall && onBookCall(serviceName)}
      />

      <ProjectsPortfolioGrid
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <ProjectsAssurance
        onBookAssessment={() => onBookCall && onBookCall('Turnkey Solutions')}
      />

      <PreFooterNewsletter />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={(serviceName) => onBookCall && onBookCall(serviceName)}
      />
    </div>
  );
}
