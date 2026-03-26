import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import AsciiBackground from './components/AsciiBackground';
import ThreeScene from './components/ThreeScene';
import Navbar from './components/Navbar';
import PortfolioGrid from './components/PortfolioGrid';
import ProjectModal from './components/ProjectModal';

// Mock data for portfolio items
const portfolioItems = [
  {
    id: 1,
    title: "Neon City 3D",
    description: "A futuristic 3D cityscape with interactive elements",
    category: "3D",
    imageUrl: "https://images.unsplash.com/photo-1510279770292-4b34de9f5c25?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    details: "An immersive 3D environment showcasing a cyberpunk city with neon lights and interactive buildings. Built using Three.js and React, this project demonstrates advanced lighting techniques and responsive design principles.",
    technologies: ["Three.js", "React", "TypeScript", "WebGL"],
    link: "#"
  },
  {
    id: 2,
    title: "Quantum UI Kit",
    description: "A modern UI component library with futuristic design",
    category: "UI/UX",
    imageUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    details: "A comprehensive UI kit designed for modern web applications. Features over 50 components with dark mode support and customizable themes. Each component is built with accessibility in mind and follows modern design principles.",
    technologies: ["React", "Styled Components", "TypeScript", "Storybook"],
    link: "#"
  },
  {
    id: 3,
    title: "Digital Consciousness",
    description: "Animated ASCII art exploring AI consciousness",
    category: "Animation",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    details: "An experimental animation project that uses ASCII characters to visualize the concept of artificial intelligence and digital consciousness. The animation responds to user input and creates a unique experience each time.",
    technologies: ["JavaScript", "Canvas API", "Web Audio API", "p5.js"],
    link: "#"
  },
  {
    id: 4,
    title: "Cyber Nexus",
    description: "A responsive web application for cybersecurity monitoring",
    category: "Web",
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    details: "A dashboard designed for cybersecurity professionals to monitor network activity and potential threats. Features real-time data visualization, alert systems, and detailed analytics reports.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    link: "#"
  },
  {
    id: 5,
    title: "Astral Projection",
    description: "3D space exploration with procedural generation",
    category: "3D",
    imageUrl: "https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    details: "An interactive 3D space exploration experience where users can travel through procedurally generated galaxies and nebulae. Each star system is unique and created using mathematical algorithms.",
    technologies: ["Three.js", "React", "WebGL", "GLSL Shaders"],
    link: "#"
  },
  {
    id: 6,
    title: "Neural Pathways",
    description: "Interactive visualization of neural networks",
    category: "Web",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    details: "A web application that visualizes how neural networks process information. Users can adjust parameters and see how data flows through different layers of the network.",
    technologies: ["React", "D3.js", "TensorFlow.js", "TypeScript"],
    link: "#"
  }
];

const App: React.FC = () => {
  const [currentCategory, setCurrentCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [filteredItems, setFilteredItems] = useState(portfolioItems);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentCategory === 'All') {
      setFilteredItems(portfolioItems);
    } else {
      setFilteredItems(portfolioItems.filter(item => item.category === currentCategory));
    }
  }, [currentCategory]);

  const handleCategoryChange = (category: string) => {
    setCurrentCategory(category);
  };

  const handleProjectClick = (project: any) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === '3d' ? 'grid' : '3d');
  };

  if (isLoading) {
    return (
      <LoadingScreen>
        <LoadingText className="glow">INITIALIZING PORTFOLIO_3D</LoadingText>
      </LoadingScreen>
    );
  }

  return (
    <AppContainer>
      <AsciiBackground intensity={0.2} color="#0ff" />
      
      <Navbar 
        onCategoryChange={handleCategoryChange} 
        currentCategory={currentCategory} 
      />
      
      <HeaderSection>
        <Title className="glow">DIGITAL PORTFOLIO</Title>
        <Subtitle>Exploring the intersection of technology and creativity</Subtitle>
        <ViewModeToggle onClick={toggleViewMode}>
          {viewMode === '3d' ? 'Switch to Grid View' : 'Switch to 3D View'}
        </ViewModeToggle>
      </HeaderSection>
      
      <MainContent>
        {viewMode === '3d' ? (
          <ThreeScene 
            portfolioItems={filteredItems} 
            onItemClick={handleProjectClick} 
          />
        ) : (
          <PortfolioGrid 
            items={filteredItems} 
            onItemClick={handleProjectClick} 
          />
        )}
      </MainContent>
      
      <FooterSection id="contact">
        <FooterTitle>CONTACT</FooterTitle>
        <ContactInfo>
          <ContactItem>
            <ContactLabel>Email:</ContactLabel>
            <ContactValue>contact@portfolio3d.dev</ContactValue>
          </ContactItem>
          <ContactItem>
            <ContactLabel>GitHub:</ContactLabel>
            <ContactValue>github.com/portfolio3d</ContactValue>
          </ContactItem>
          <ContactItem>
            <ContactLabel>LinkedIn:</ContactLabel>
            <ContactValue>linkedin.com/in/portfolio3d</ContactValue>
          </ContactItem>
        </ContactInfo>
        <FooterNote>© 2026 Portfolio3D. All rights reserved.</FooterNote>
      </FooterSection>
      
      <ProjectModal 
        project={selectedProject} 
        onClose={closeModal} 
      />
    </AppContainer>
  );
};

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #000;
  color: #fff;
`;

const LoadingScreen = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #000;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

const LoadingText = styled.div`
  font-family: 'Orbitron', sans-serif;
  font-size: 2rem;
  color: #0ff;
`;

const HeaderSection = styled.header`
  padding: 8rem 2rem 2rem;
  text-align: center;
  position: relative;
  z-index: 10;
  
  @media (max-width: 768px) {
    padding: 6rem 1rem 1rem;
  }
`;

const Title = styled.h1`
  font-family: 'Orbitron', sans-serif;
  font-size: 3.5rem;
  margin-bottom: 1rem;
  color: #0ff;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #ccc;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const ViewModeToggle = styled.button`
  background: rgba(0, 255, 255, 0.1);
  color: #0ff;
  border: 1px solid #0ff;
  padding: 0.8rem 2rem;
  border-radius: 4px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(0, 255, 255, 0.2);
    box-shadow: 0 0 15px rgba(0, 255, 255, 0.4);
  }
`;

const MainContent = styled.main`
  min-height: 70vh;
  position: relative;
  z-index: 10;
`;

const FooterSection = styled.footer`
  padding: 4rem 2rem;
  background: rgba(10, 10, 30, 0.8);
  border-top: 1px solid rgba(0, 255, 255, 0.2);
  position: relative;
  z-index: 10;
  
  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const FooterTitle = styled.h2`
  font-family: 'Orbitron', sans-serif;
  font-size: 2rem;
  color: #0ff;
  margin-bottom: 2rem;
  text-align: center;
`;

const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
`;

const ContactItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ContactLabel = styled.span`
  color: #ccc;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const ContactValue = styled.span`
  color: #0ff;
  font-size: 1.1rem;
  font-weight: 500;
`;

const FooterNote = styled.p`
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  margin-top: 2rem;
`;

export default App;