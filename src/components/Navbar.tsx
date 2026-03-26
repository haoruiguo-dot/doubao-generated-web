import React, { useState } from 'react';
import styled from 'styled-components';

interface NavbarProps {
  onCategoryChange: (category: string) => void;
  currentCategory: string;
}

const Navbar: React.FC<NavbarProps> = ({ onCategoryChange, currentCategory }) => {
  const [isOpen, setIsOpen] = useState(false);

  const categories = ['All', 'Web', '3D', 'Animation', 'UI/UX'];

  return (
    <NavContainer>
      <Logo className="glow">PORTFOLIO_3D</Logo>
      
      <MobileMenuButton onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </MobileMenuButton>
      
      <NavLinks isOpen={isOpen}>
        {categories.map((category) => (
          <NavLink
            key={category}
            isActive={currentCategory === category}
            onClick={() => {
              onCategoryChange(category);
              setIsOpen(false);
            }}
          >
            {category}
          </NavLink>
        ))}
        <ContactLink href="#contact">Contact</ContactLink>
      </NavLinks>
    </NavContainer>
  );
};

const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 255, 255, 0.3);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-family: 'Orbitron', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #0ff;
  text-decoration: none;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const NavLinks = styled.div<{ isOpen: boolean }>`
  display: flex;
  gap: 2rem;
  align-items: center;
  
  @media (max-width: 768px) {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.95);
    backdrop-filter: blur(10px);
    flex-direction: column;
    padding: 2rem;
    gap: 1.5rem;
    border-bottom: 1px solid rgba(0, 255, 255, 0.3);
    transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-100%)')};
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    pointer-events: ${({ isOpen }) => (isOpen ? 'all' : 'none')};
    transition: all 0.3s ease;
  }
`;

const NavLink = styled.button<{ isActive: boolean }>`
  background: none;
  border: none;
  color: ${({ isActive }) => (isActive ? '#0ff' : '#fff')};
  font-family: 'Rajdhani', sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  padding: 0.5rem 0;
  transition: all 0.3s ease;
  
  &:hover {
    color: #0ff;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${({ isActive }) => (isActive ? '100%' : '0')};
    height: 2px;
    background-color: #0ff;
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const ContactLink = styled.a`
  background: linear-gradient(90deg, #0ff, #f0f);
  color: #000;
  padding: 0.5rem 1.5rem;
  border-radius: 4px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 255, 0.4);
    color: #000;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 30px;
  height: 20px;
  background: none;
  border: none;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: flex;
  }
  
  span {
    width: 100%;
    height: 2px;
    background-color: #0ff;
    transition: all 0.3s ease;
    
    &:nth-child(2) {
      opacity: 1;
    }
    
    &:first-child {
      transform-origin: top left;
    }
    
    &:last-child {
      transform-origin: bottom left;
    }
  }
  
  &:hover span {
    background-color: #f0f;
  }
  
  &:active span {
    background-color: #f0f;
  }
`;

export default Navbar;