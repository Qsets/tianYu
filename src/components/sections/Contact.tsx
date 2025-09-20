import React from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { Mail, Phone, User } from 'lucide-react';
import { theme } from '../../styles/theme';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

const ContactSection = styled.section`
  padding: ${theme.spacing['5xl']} ${theme.spacing.xl};
  background: ${theme.colors.neutral.white};
  position: relative;
  
  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing['4xl']} ${theme.spacing.lg};
  }
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['3xl']} ${theme.spacing.md};
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing['4xl']};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.typography.fontSize['4xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  background: ${theme.colors.primary.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: ${theme.spacing.lg};
  
  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.typography.fontSize['3xl']};
  }
`;

const SectionSubtitle = styled.p`
  font-size: ${theme.typography.fontSize.lg};
  color: ${theme.colors.neutral.darkGray};
  max-width: 600px;
  margin: 0 auto;
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing['3xl']};
  
  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing['2xl']};
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};
`;

const ContactCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.lg};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: ${theme.shadows.lg};
  }
`;

const ContactIcon = styled.div`
  width: 60px;
  height: 60px;
  background: ${theme.colors.primary.gradient};
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${theme.shadows.gradient};
  flex-shrink: 0;
`;

const ContactDetails = styled.div`
  flex: 1;
`;

const ContactTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.neutral.charcoal};
  margin-bottom: ${theme.spacing.xs};
`;

const ContactValue = styled.p`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.neutral.darkGray};
  margin-bottom: ${theme.spacing.xs};
`;

const ContactDescription = styled.p`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.neutral.darkGray};
  opacity: 0.8;
`;

export const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: User,
      title: '专属客服',
      value: '陈境秋',
      description: '专业设计顾问，为您提供一对一咨询服务'
    },
    {
      icon: Mail,
      title: '邮箱联系',
      value: 'chenjingqiu66@gmail.com',
      description: '24小时内回复，详细沟通您的设计需求'
    },
    {
      icon: Phone,
      title: '国际电话',
      value: '+1 (929) 237-1860',
      description: '工作时间：周一至周五 9:00-18:00 (EST)'
    }
  ];

  return (
    <ContactSection id="contact">
      <Container>
        <SectionHeader>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            viewport={{ once: true }}
          >
            <SectionTitle>联系我们</SectionTitle>
            <SectionSubtitle>
              准备开始您的设计项目了吗？我们的专业团队随时为您提供咨询服务。
              您可以通过以下方式联系我们，我们将竭诚为您服务。
            </SectionSubtitle>
          </motion.div>
        </SectionHeader>

        <ContactGrid>
          <ContactInfo>
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  ease: "easeOut"
                }}
                viewport={{ once: true }}
              >
                <ContactCard>
                  <ContactIcon>
                    <info.icon size={24} color="white" />
                  </ContactIcon>
                  <ContactDetails>
                    <ContactTitle>{info.title}</ContactTitle>
                    <ContactValue>{info.value}</ContactValue>
                    <ContactDescription>{info.description}</ContactDescription>
                  </ContactDetails>
                </ContactCard>
              </motion.div>
            ))}
          </ContactInfo>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div style={{
              background: 'linear-gradient(135deg, rgba(107, 115, 255, 0.1) 0%, rgba(255, 158, 199, 0.1) 100%)',
              borderRadius: theme.borderRadius['2xl'],
              padding: theme.spacing['2xl'],
              textAlign: 'center'
            }}>
              <h3 style={{ 
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.semibold,
                color: theme.colors.neutral.charcoal,
                marginBottom: theme.spacing.lg
              }}>
                开始您的设计之旅
              </h3>
              <p style={{
                fontSize: theme.typography.fontSize.lg,
                color: theme.colors.neutral.darkGray,
                lineHeight: theme.typography.lineHeight.relaxed,
                marginBottom: theme.spacing.xl
              }}>
                无论您需要品牌设计、动画制作还是其他创意服务，
                我们都将为您提供专业、高效的解决方案。
                请通过上述联系方式与我们取得联系，
                让我们一起将您的创意想法转化为令人惊艳的视觉作品。
              </p>
              <div style={{
                display: 'flex',
                gap: theme.spacing.md,
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}>
                <Button 
                  variant="primary"
                  onClick={() => window.open('mailto:chenjingqiu66@gmail.com', '_blank')}
                >
                  发送邮件
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.open('tel:+19292371860', '_blank')}
                >
                  拨打电话
                </Button>
              </div>
            </div>
          </motion.div>
        </ContactGrid>
      </Container>
    </ContactSection>
  );
};