import React, { useState } from 'react';
import styled from '@emotion/styled';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Star, Users, Clock, Award, ChevronRight } from 'lucide-react';
import { theme } from '../../styles/theme';
import { Card, CardContent, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';

const TeamsSection = styled.section`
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

const TeamsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: ${theme.spacing['2xl']};
  margin-bottom: ${theme.spacing['4xl']};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

const TeamCard = styled(Card)<{ tier: 'chief' | 'senior' | 'classic' }>`
  position: relative;
  overflow: hidden;
  cursor: pointer;
  
  ${(props) => {
    const { tier } = props;
    switch (tier) {
      case 'chief':
        return `
          background: ${theme.colors.primary.gradient};
          color: ${theme.colors.neutral.white};
          box-shadow: ${theme.shadows.gradient};
          border: 2px solid transparent;
          
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #FFD700, #FFA500, #FFD700);
            animation: shimmer 2s ease-in-out infinite;
          }
          
          @keyframes shimmer {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
        `;
      case 'senior':
        return `
          background: ${theme.colors.neutral.white};
          border: 2px solid ${theme.colors.primary.blue};
          box-shadow: ${theme.shadows.lg};
          
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: ${theme.colors.primary.blue};
          }
        `;
      default:
        return `
          background: ${theme.colors.neutral.white};
          border: 1px solid ${theme.colors.neutral.gray};
          box-shadow: ${theme.shadows.md};
          
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 2px;
            background: ${theme.colors.primary.pink};
          }
        `;
    }
  }}
`;

const TeamHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
`;

const TierIcon = styled.div<{ tier: 'chief' | 'senior' | 'classic' }>`
  width: 60px;
  height: 60px;
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  
  ${(props) => {
    const { tier } = props;
    switch (tier) {
      case 'chief':
        return `
          background: linear-gradient(135deg, #FFD700, #FFA500);
          box-shadow: 0 4px 20px rgba(255, 215, 0, 0.4);
        `;
      case 'senior':
        return `
          background: ${theme.colors.primary.blue};
          box-shadow: 0 4px 20px ${theme.colors.alpha.primaryBlue20};
        `;
      default:
        return `
          background: ${theme.colors.primary.pink};
          box-shadow: 0 4px 20px ${theme.colors.alpha.primaryPink20};
        `;
    }
  }}
`;

const TeamInfo = styled.div`
  flex: 1;
`;

const TeamName = styled.h3`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  margin-bottom: ${theme.spacing.xs};
`;

const TeamMembers = styled.p`
  font-size: ${theme.typography.fontSize.sm};
  opacity: 0.8;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

const PriceRange = styled.div`
  background: ${theme.colors.alpha.black10};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.lg};
  margin: ${theme.spacing.lg} 0;
`;

const PriceLabel = styled.p`
  font-size: ${theme.typography.fontSize.sm};
  opacity: 0.8;
  margin-bottom: ${theme.spacing.xs};
`;

const PriceValue = styled.p`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
`;

const FeaturesList = styled.ul`
  list-style: none;
  margin: ${theme.spacing.lg} 0;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.base};
`;

const DetailModal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${theme.colors.alpha.black20};
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: ${theme.zIndex.modal};
  padding: ${theme.spacing.xl};
`;

const ModalContent = styled(motion.div)`
  background: ${theme.colors.neutral.white};
  border-radius: ${theme.borderRadius['2xl']};
  padding: ${theme.spacing['2xl']};
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: ${theme.shadows['2xl']};
`;

const CloseButton = styled.button`
  position: absolute;
  top: ${theme.spacing.lg};
  right: ${theme.spacing.lg};
  width: 40px;
  height: 40px;
  border-radius: ${theme.borderRadius.full};
  background: ${theme.colors.neutral.gray};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  
  &:hover {
    background: ${theme.colors.primary.blue};
    color: ${theme.colors.neutral.white};
  }
`;

interface TeamData {
  id: string;
  tier: 'chief' | 'senior' | 'classic';
  name: string;
  members: number;
  memberNames: string[];
  priceRange: string;
  hourlyRate: string;
  description: string;
  features: string[];
  specialties: string[];
  experience: string;
  portfolio: string[];
}

const teamsData: TeamData[] = [
  {
    id: 'chief',
    tier: 'chief',
    name: '首席设计总监',
    members: 1,
    memberNames: ['岫杪'],
    priceRange: '¥1,500 - 3,000',
    hourlyRate: '每小时',
    description: '唯一席位的首席设计总监，拥有国际4A公司创意总监级别的专业水准，专注于高端品牌视觉设计和创意指导。',
    features: [
      '国际4A公司标准服务',
      '一对一专属设计指导',
      '品牌战略咨询',
      '创意概念开发',
      '高端项目优先权',
      '24小时响应服务'
    ],
    specialties: [
      '品牌视觉系统设计',
      '高端动画制作',
      '创意概念开发',
      '商业价值分析'
    ],
    experience: '15年+国际设计经验',
    portfolio: ['国际知名品牌VI设计', '获奖动画作品', '商业空间设计']
  },
  {
    id: 'senior',
    tier: 'senior',
    name: '资深设计团队',
    members: 3,
    memberNames: ['陈氏设计组成员'],
    priceRange: '¥800 - 1,500',
    hourlyRate: '每小时',
    description: '由3位资深设计专家组成的精英团队，对标行业资深设计师报价，提供专业的设计解决方案。',
    features: [
      '资深设计师服务',
      '团队协作优势',
      '多元化设计风格',
      '项目管理支持',
      '质量保证体系',
      '快速响应机制'
    ],
    specialties: [
      '企业品牌设计',
      '数字媒体制作',
      '用户体验设计',
      '视觉传达设计'
    ],
    experience: '8-12年专业设计经验',
    portfolio: ['企业品牌重塑', '数字化转型设计', '用户界面设计']
  },
  {
    id: 'classic',
    tier: 'classic',
    name: '经典设计组',
    members: 5,
    memberNames: ['夏氏设计组成员'],
    priceRange: '¥300 - 800',
    hourlyRate: '每小时',
    description: '由5位优秀设计师组成的经典设计组，参照市场优质设计服务价格区间，提供高性价比的设计服务。',
    features: [
      '优质设计服务',
      '高性价比选择',
      '灵活服务模式',
      '标准化流程',
      '及时沟通反馈',
      '多样化解决方案'
    ],
    specialties: [
      '平面设计',
      '插画创作',
      '包装设计',
      '宣传物料设计'
    ],
    experience: '3-8年设计经验',
    portfolio: ['品牌物料设计', '插画作品集', '包装设计案例']
  }
];

export const DesignerTeams: React.FC = () => {
  const [selectedTeam, setSelectedTeam] = useState<TeamData | null>(null);

  const getIcon = (tier: 'chief' | 'senior' | 'classic') => {
    switch (tier) {
      case 'chief':
        return <Crown size={24} color="white" />;
      case 'senior':
        return <Star size={24} color="white" />;
      default:
        return <Award size={24} color="white" />;
    }
  };

  return (
    <TeamsSection id="designers">
      <Container>
        <SectionHeader>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            viewport={{ once: true }}
          >
            <SectionTitle>专业设计师分级体系</SectionTitle>
            <SectionSubtitle>
              我们建立了完善的设计师分级体系，从首席设计总监到经典设计组，
              为不同需求的客户提供最适合的专业设计服务。
            </SectionSubtitle>
          </motion.div>
        </SectionHeader>

        <TeamsGrid>
          {teamsData.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2,
                ease: [0.4, 0, 0.2, 1] 
              }}
              viewport={{ once: true }}
            >
              <TeamCard
                tier={team.tier}
                hover
                onClick={() => setSelectedTeam(team)}
              >
                <CardContent>
                  <TeamHeader>
                    <TierIcon tier={team.tier}>
                      {getIcon(team.tier)}
                    </TierIcon>
                    <TeamInfo>
                      <TeamName>{team.name}</TeamName>
                      <TeamMembers>
                        <Users size={16} />
                        {team.members === 1 ? '唯一席位' : `${team.members}位专家`}
                      </TeamMembers>
                    </TeamInfo>
                  </TeamHeader>

                  <PriceRange>
                    <PriceLabel>收费标准</PriceLabel>
                    <PriceValue>{team.priceRange} / {team.hourlyRate}</PriceValue>
                  </PriceRange>

                  <CardDescription>{team.description}</CardDescription>

                  <FeaturesList>
                    {team.features.slice(0, 3).map((feature, idx) => (
                      <FeatureItem key={idx}>
                        <ChevronRight size={16} />
                        {feature}
                      </FeatureItem>
                    ))}
                  </FeaturesList>

                  <Button 
                    variant={team.tier === 'chief' ? 'secondary' : 'primary'}
                    fullWidth
                    onClick={() => setSelectedTeam(team)}
                  >
                    查看详细信息
                  </Button>
                </CardContent>
              </TeamCard>
            </motion.div>
          ))}
        </TeamsGrid>
      </Container>

      <AnimatePresence>
        {selectedTeam && (
          <DetailModal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTeam(null)}
          >
            <ModalContent
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <CloseButton onClick={() => setSelectedTeam(null)}>
                ×
              </CloseButton>
              
              <TeamHeader>
                <TierIcon tier={selectedTeam.tier}>
                  {getIcon(selectedTeam.tier)}
                </TierIcon>
                <TeamInfo>
                  <TeamName>{selectedTeam.name}</TeamName>
                  <TeamMembers>
                    <Clock size={16} />
                    {selectedTeam.experience}
                  </TeamMembers>
                </TeamInfo>
              </TeamHeader>

              <CardDescription>{selectedTeam.description}</CardDescription>

              <div style={{ marginTop: theme.spacing.lg }}>
                <h4 style={{ marginBottom: theme.spacing.md }}>服务特色</h4>
                <FeaturesList>
                  {selectedTeam.features.map((feature, idx) => (
                    <FeatureItem key={idx}>
                      <ChevronRight size={16} />
                      {feature}
                    </FeatureItem>
                  ))}
                </FeaturesList>
              </div>

              <div style={{ marginTop: theme.spacing.lg }}>
                <h4 style={{ marginBottom: theme.spacing.md }}>专业领域</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing.sm }}>
                  {selectedTeam.specialties.map((specialty, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                        background: theme.colors.alpha.primaryBlue10,
                        borderRadius: theme.borderRadius.md,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.primary.blue
                      }}
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ 
                marginTop: theme.spacing.xl,
                display: 'flex',
                gap: theme.spacing.md
              }}>
                <Button 
                  variant="primary" 
                  fullWidth
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    setSelectedTeam(null);
                  }}
                >
                  立即咨询
                </Button>
                <Button 
                  variant="outline" 
                  fullWidth
                  onClick={() => setSelectedTeam(null)}
                >
                  关闭
                </Button>
              </div>
            </ModalContent>
          </DetailModal>
        )}
      </AnimatePresence>
    </TeamsSection>
  );
};