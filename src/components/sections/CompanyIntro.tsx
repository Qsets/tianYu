import React from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { Sparkles, Palette, Zap, Target, Award, Globe } from 'lucide-react';
import { theme } from '../../styles/theme';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';

const IntroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: ${theme.spacing['4xl']} ${theme.spacing.xl};
  background: linear-gradient(135deg, 
    ${theme.colors.neutral.white} 0%, 
    ${theme.colors.secondary.lightBlue} 50%, 
    ${theme.colors.secondary.lightPink} 100%
  );
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, 
      ${theme.colors.alpha.primaryBlue10} 0%, 
      transparent 50%
    );
    animation: float 20s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(30px, -30px) rotate(120deg); }
    66% { transform: translate(-20px, 20px) rotate(240deg); }
  }
  
  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing['3xl']} ${theme.spacing.lg};
  }
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.md};
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const IntroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing['3xl']};
  align-items: center;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing['2xl']};
    text-align: center;
  }
`;

const IntroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};
`;

const CompanyLogo = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
`;

const LogoIcon = styled.div`
  width: 60px;
  height: 60px;
  background: ${theme.colors.primary.gradient};
  border-radius: ${theme.borderRadius.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${theme.shadows.gradient};
`;

const CompanyName = styled.h1`
  font-size: ${theme.typography.fontSize['4xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  background: ${theme.colors.primary.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.typography.fontSize['3xl']};
  }
`;

const Tagline = styled.h2`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.neutral.charcoal};
  line-height: ${theme.typography.lineHeight.tight};
  margin-bottom: ${theme.spacing.lg};
  
  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.typography.fontSize.xl};
  }
`;

const Description = styled.p`
  font-size: ${theme.typography.fontSize.lg};
  color: ${theme.colors.neutral.darkGray};
  line-height: ${theme.typography.lineHeight.relaxed};
  margin-bottom: ${theme.spacing.xl};
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing.lg};
`;

const ServiceCard = styled(Card)`
  text-align: center;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  
  &:hover {
    transform: translateY(-8px);
  }
`;

const ServiceIcon = styled.div`
  width: 80px;
  height: 80px;
  background: ${theme.colors.primary.gradient};
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${theme.spacing.lg};
  box-shadow: ${theme.shadows.gradient};
`;

const ServiceTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.neutral.charcoal};
  margin-bottom: ${theme.spacing.sm};
`;

const ServiceDescription = styled.p`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.neutral.darkGray};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const CTASection = styled.div`
  text-align: center;
  margin-top: ${theme.spacing['3xl']};
`;

const services = [
  {
    icon: Palette,
    title: '高端2D/3D动画设计',
    description: '专业动漫游戏设计，打造视觉震撼的数字艺术作品'
  },
  {
    icon: Target,
    title: '企业品牌视觉设计',
    description: '包含LOGO设计与VI系统，塑造独特的品牌形象'
  },
  {
    icon: Sparkles,
    title: '人生规划视觉呈现',
    description: '将抽象概念转化为直观的视觉表达，助力人生规划'
  },
  {
    icon: Zap,
    title: '电力配网工程可视化',
    description: '专业的工程可视化设计，提升项目展示效果'
  },
  {
    icon: Award,
    title: '个性化签名艺术',
    description: '独特的艺术签名创作，彰显个人品味与风格'
  },
  {
    icon: Globe,
    title: '私人定制头像服务',
    description: '量身定制的专属头像设计，展现独特个性魅力'
  }
];

export const CompanyIntro: React.FC = () => {
  return (
    <IntroSection>
      <Container>
        <IntroGrid>
          <IntroContent>
            <CompanyLogo
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <LogoIcon>
                <Sparkles size={32} color="white" />
              </LogoIcon>
              <CompanyName>天谕设计</CompanyName>
            </CompanyLogo>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <Tagline>用前沿设计语言诠释商业价值与艺术美学的完美平衡</Tagline>
              <Description>
                我们是一家专注于高端设计服务的创意公司，致力于为客户提供从概念到实现的全方位视觉解决方案。
                凭借专业的设计团队和前沿的创作理念，我们将商业需求与艺术美学完美融合，创造出具有独特价值的设计作品。
              </Description>
              
              <CTASection>
                <Button size="lg" onClick={() => {
                  document.getElementById('designers')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  了解我们的设计团队
                </Button>
              </CTASection>
            </motion.div>
          </IntroContent>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <ServicesGrid>
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.6 + index * 0.1,
                    ease: [0.4, 0, 0.2, 1] 
                  }}
                >
                  <ServiceCard hover variant="glass">
                    <CardContent>
                      <ServiceIcon>
                        <service.icon size={32} color="white" />
                      </ServiceIcon>
                      <ServiceTitle>{service.title}</ServiceTitle>
                      <ServiceDescription>{service.description}</ServiceDescription>
                    </CardContent>
                  </ServiceCard>
                </motion.div>
              ))}
            </ServicesGrid>
          </motion.div>
        </IntroGrid>
      </Container>
    </IntroSection>
  );
};