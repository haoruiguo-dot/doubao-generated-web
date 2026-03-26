import React from 'react';
import styled from 'styled-components';

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  details?: string;
  technologies?: string[];
  link?: string;
}

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>×</CloseButton>
        
        <ModalHeader>
          <h2>{project.title}</h2>
          <span>{project.category}</span>
        </ModalHeader>
        
        <ModalImage src={project.imageUrl} alt={project.title} />
        
        <ModalBody>
          <p>{project.details || project.description}</p>
          
          {project.technologies && project.technologies.length > 0 && (
            <TechnologiesSection>
              <h3>Technologies Used</h3>
              <TechnologiesList>
                {project.technologies.map((tech, index) => (
                  <TechBadge key={index}>{tech}</TechBadge>
                ))}
              </TechnologiesList>
            </TechnologiesSection>
          )}
          
          {project.link && (
            <ProjectLink href={project.link} target="_blank" rel="noopener noreferrer">
              Visit Live Project
            </ProjectLink>
          )}
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  );
};

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background: rgba(10, 10, 30, 0.95);
  border-radius: 8px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid #0ff;
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.3);
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: #fff;
  font-size: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    color: #0ff;
    transform: rotate(90deg);
  }
`;

const ModalHeader = styled.div`
  padding: 2rem 2rem 1rem;
  border-bottom: 1px solid rgba(0, 255, 255, 0.2);
  
  h2 {
    color: #0ff;
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  span {
    color: #ccc;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
`;

const ModalImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
`;

const ModalBody = styled.div`
  padding: 2rem;
  
  p {
    color: #fff;
    line-height: 1.6;
    margin-bottom: 2rem;
  }
`;

const TechnologiesSection = styled.div`
  margin-bottom: 2rem;
  
  h3 {
    color: #0ff;
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }
`;

const TechnologiesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const TechBadge = styled.span`
  background: rgba(0, 255, 255, 0.2);
  color: #0ff;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  border: 1px solid rgba(0, 255, 255, 0.3);
`;

const ProjectLink = styled.a`
  display: inline-block;
  background: linear-gradient(90deg, #0ff, #f0f);
  color: #000;
  padding: 0.8rem 2rem;
  border-radius: 4px;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 255, 0.4);
    color: #000;
  }
`;

export default ProjectModal;