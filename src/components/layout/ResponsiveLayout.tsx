import React, { useState, useEffect } from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { Menu, X, ChevronUp } from 'lucide-react';
import { theme } from '../../styles/theme';
import { Button } from '../ui/Button';

const LayoutContainer = styled.div`
  position: relative;
  min-height: 100vh;
`;

const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: ${theme.colors.alpha.white90};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid ${theme.colors.alpha.black10};
  z-index: ${theme.zIndex.sticky};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.md} ${theme.spacing.lg};
  }
`;

const Logo = styled.div`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  background: ${theme.colors.primary.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const NavLinks = styled.div<{ isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  
  @media (max-width: ${theme.breakpoints.md}) {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: ${theme.colors.alpha.white90};
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid ${theme.colors.alpha.black10};
    flex-direction: column;
    padding: ${theme.spacing.xl};
    transform: translateY(${props => props.isOpen ? '0' : '-100%'});
    opacity: ${props => props.isOpen ? '1' : '0'};
    visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  }
`;

const NavLink = styled.a`
  color: ${theme.colors.neutral.charcoal};
  text-decoration: none;
  font-weight: ${theme.typography.fontWeight.medium};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  position: relative;
  
  &:hover {
    color: ${theme.colors.primary.blue};
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${theme.colors.primary.gradient};
    transition: width ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${theme.colors.neutral.charcoal};
  cursor: pointer;
  
  @media (max-width: ${theme.breakpoints.md}) {
    display: block;
  }
`;

const MainContent = styled.main`
  padding-top: 80px;
`;

const BackToTop = styled(motion.button)<{ visible: boolean }>`
  position: fixed;
  bottom: ${theme.spacing.xl};
  right: ${theme.spacing.xl};
  width: 50px;
  height: 50px;
  border-radius: ${theme.borderRadius.full};
  background: ${theme.colors.primary.gradient};
  color: ${theme.colors.neutral.white};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${theme.shadows.gradient};
  z-index: ${theme.zIndex.fixed};
  opacity: ${props => props.visible ? 1 : 0};
  visibility: ${props => props.visible ? 'visible' : 'hidden'};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.xl};
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    bottom: ${theme.spacing.lg};
    right: ${theme.spacing.lg};
  }
`;

const BreakpointIndicator = styled.div`
  position: fixed;
  top: ${theme.spacing.lg};
  left: ${theme.spacing.lg};
  background: ${theme.colors.alpha.black20};
  color: ${theme.colors.neutral.white};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  z-index: ${theme.zIndex.tooltip};
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  
  @media (min-width: 1536px) {
    &::after { content: '2XL (≥1536px)'; }
  }
  
  @media (max-width: 1535px) and (min-width: 1280px) {
    &::after { content: 'XL (1280px-1535px)'; }
  }
  
  @media (max-width: 1279px) and (min-width: 1024px) {
    &::after { content: 'LG (1024px-1279px)'; }
  }
  
  @media (max-width: 1023px) and (min-width: 768px) {
    &::after { content: 'MD (768px-1023px)'; }
  }
  
  @media (max-width: 767px) and (min-width: 640px) {
    &::after { content: 'SM (640px-767px)'; }
  }
  
  @media (max-width: 639px) {
    &::after { content: 'XS (<640px)'; }
  }
`;

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  showBreakpointIndicator?: boolean;
}

export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({ 
  children, 
  showBreakpointIndicator = false 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setShowBackToTop(currentScrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: '首页', id: 'home' },
    { label: '团队', id: 'designers' },
    { label: '作品', id: 'portfolio' },
    { label: '功能', id: 'enhanced-features' },
    { label: '联系', id: 'contact' }
  ];

  return (
    <LayoutContainer>
      {showBreakpointIndicator && <BreakpointIndicator />}
      
      <Header
        style={{
          transform: scrollY > 100 ? 'translateY(-10px)' : 'translateY(0)',
          boxShadow: scrollY > 100 ? theme.shadows.lg : 'none'
        }}
      >
        <Nav>
          <Logo>天谕设计</Logo>
          
          <NavLinks isOpen={isMenuOpen}>
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
              >
                {item.label}
              </NavLink>
            ))}
            
            <Button
              size="sm"
              onClick={() => scrollToSection('contact')}
            >
              开始咨询
            </Button>
          </NavLinks>
          
          <MobileMenuButton
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="切换菜单"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </MobileMenuButton>
        </Nav>
      </Header>

      <MainContent id="home">
        {children}
      </MainContent>

      <BackToTop
        visible={showBackToTop}
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="回到顶部"
      >
        <ChevronUp size={24} />
      </BackToTop>
    </LayoutContainer>
  );
};