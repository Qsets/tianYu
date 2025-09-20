import React, { useState } from 'react';
import styled from '@emotion/styled';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ZoomIn, ExternalLink, Play } from 'lucide-react';
import { theme } from '../../styles/theme';
import { Button } from '../ui/Button';

const PortfolioSection = styled.section`
  padding: ${theme.spacing['5xl']} ${theme.spacing.xl};
  background: linear-gradient(135deg, 
    ${theme.colors.secondary.lightBlue} 0%, 
    ${theme.colors.neutral.white} 50%,
    ${theme.colors.secondary.lightPink} 100%
  );
  
  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing['4xl']} ${theme.spacing.lg};
  }
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['3xl']} ${theme.spacing.md};
  }
`;

const Container = styled.div`
  max-width: 1400px;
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
  margin: 0 auto ${theme.spacing['2xl']};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const FilterBar = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing['3xl']};
  flex-wrap: wrap;
`;

const FilterButton = styled.button<{ active: boolean }>`
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  
  ${(props) => {
    const { active } = props;
    return active ? `
      background: ${theme.colors.primary.gradient};
      color: ${theme.colors.neutral.white};
      box-shadow: ${theme.shadows.gradient};
    ` : `
      background: ${theme.colors.neutral.white};
      color: ${theme.colors.neutral.darkGray};
      border: 1px solid ${theme.colors.neutral.gray};
      
      &:hover {
        background: ${theme.colors.alpha.primaryBlue10};
        color: ${theme.colors.primary.blue};
        border-color: ${theme.colors.primary.blue};
      }
    `;
  }}
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: ${theme.spacing.xl};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.lg};
  }
`;

const PortfolioItem = styled(motion.div)`
  position: relative;
  border-radius: ${theme.borderRadius.xl};
  overflow: hidden;
  background: ${theme.colors.neutral.white};
  box-shadow: ${theme.shadows.lg};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: ${theme.shadows.xl};
  }
`;

const ItemImage = styled.div<{ bgImage: string }>`
  height: 250px;
  background: ${props => props.bgImage};
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      ${theme.colors.alpha.primaryBlue20} 0%,
      ${theme.colors.alpha.primaryPink20} 100%
    );
    opacity: 0;
    transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  }
  
  .portfolio-item:hover &::after {
    opacity: 1;
  }
`;

interface PortfolioItemData {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  type: 'image' | 'video';
  tags: string[];
}

const portfolioData: PortfolioItemData[] = [
  {
    id: '1',
    title: '高端品牌视觉系统设计',
    category: '品牌设计',
    description: '为知名企业打造的完整品牌视觉识别系统，包含LOGO设计、VI手册、应用规范等。',
    image: theme.colors.primary.gradient,
    type: 'image',
    tags: ['品牌设计', 'VI系统', 'LOGO']
  },
  {
    id: '2',
    title: '3D动画演示片段',
    category: '动画制作',
    description: '专业的3D动画制作，展现产品特性和品牌故事，提升视觉冲击力。',
    image: theme.colors.primary.gradientReverse,
    type: 'video',
    tags: ['3D动画', '产品演示', '视觉特效']
  },
  {
    id: '3',
    title: '插画艺术作品集',
    category: '插画设计',
    description: '原创插画作品，融合现代设计理念与传统艺术表现形式。',
    image: `linear-gradient(135deg, ${theme.colors.secondary.darkBlue}, ${theme.colors.secondary.darkPink})`,
    type: 'image',
    tags: ['插画', '艺术创作', '视觉表达']
  },
  {
    id: '4',
    title: '电力工程可视化设计',
    category: '工程设计',
    description: '专业的电力配网工程可视化方案，提升工程展示效果和理解度。',
    image: `linear-gradient(135deg, ${theme.colors.functional.info}, ${theme.colors.primary.blue})`,
    type: 'image',
    tags: ['工程可视化', '技术图表', '专业设计']
  },
  {
    id: '5',
    title: '个性化签名设计',
    category: '签名设计',
    description: '独特的艺术签名创作，彰显个人品味与专业形象。',
    image: `linear-gradient(135deg, ${theme.colors.primary.pink}, ${theme.colors.secondary.lightPink})`,
    type: 'image',
    tags: ['签名设计', '个性定制', '艺术字体']
  },
  {
    id: '6',
    title: '定制头像服务',
    category: '头像设计',
    description: '量身定制的专属头像设计，展现独特个性魅力和专业形象。',
    image: `linear-gradient(135deg, ${theme.colors.secondary.lightBlue}, ${theme.colors.primary.blue})`,
    type: 'image',
    tags: ['头像设计', '个人形象', '定制服务']
  }
];

const categories = ['全部', '品牌设计', '动画制作', '插画设计', '工程设计', '签名设计', '头像设计'];

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('全部');
  const [selectedItem, setSelectedItem] = useState<PortfolioItemData | null>(null);

  const filteredItems = activeFilter === '全部' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeFilter);

  return (
    <PortfolioSection id="portfolio">
      <Container>
        <SectionHeader>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            viewport={{ once: true }}
          >
            <SectionTitle>精品作品展示</SectionTitle>
            <SectionSubtitle>
              汇聚我们最优秀的设计作品，展现专业实力与创意水准。
              每一个项目都体现了我们对品质的追求和对客户需求的深度理解。
            </SectionSubtitle>
          </motion.div>
        </SectionHeader>

        <FilterBar>
          {categories.map((category) => (
            <FilterButton
              key={category}
              active={activeFilter === category}
              onClick={() => setActiveFilter(category)}
            >
              <Filter size={16} />
              {category}
            </FilterButton>
          ))}
        </FilterBar>

        <PortfolioGrid>
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: [0.4, 0, 0.2, 1] 
                }}
              >
                <PortfolioItem
                  whileHover={{ y: -8 }}
                  onClick={() => setSelectedItem(item)}
                  className="portfolio-item"
                >
                  <ItemImage bgImage={item.image}>
                    {item.type === 'video' && <Play size={48} />}
                    {item.type === 'image' && <ZoomIn size={48} />}
                  </ItemImage>
                  
                  <div style={{ padding: theme.spacing.lg }}>
                    <span style={{
                      display: 'inline-block',
                      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                      background: theme.colors.alpha.primaryBlue10,
                      color: theme.colors.primary.blue,
                      borderRadius: theme.borderRadius.md,
                      fontSize: theme.typography.fontSize.sm,
                      fontWeight: theme.typography.fontWeight.medium,
                      marginBottom: theme.spacing.sm
                    }}>
                      {item.category}
                    </span>
                    
                    <h3 style={{
                      fontSize: theme.typography.fontSize.xl,
                      fontWeight: theme.typography.fontWeight.semibold,
                      color: theme.colors.neutral.charcoal,
                      marginBottom: theme.spacing.sm,
                      lineHeight: theme.typography.lineHeight.tight
                    }}>
                      {item.title}
                    </h3>
                    
                    <p style={{
                      fontSize: theme.typography.fontSize.base,
                      color: theme.colors.neutral.darkGray,
                      lineHeight: theme.typography.lineHeight.relaxed
                    }}>
                      {item.description}
                    </p>
                  </div>
                </PortfolioItem>
              </motion.div>
            ))}
          </AnimatePresence>
        </PortfolioGrid>

        <div style={{ 
          textAlign: 'center', 
          marginTop: theme.spacing['4xl'] 
        }}>
          <Button 
            size="lg"
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            联系我们定制您的专属设计
          </Button>
        </div>
      </Container>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: theme.colors.alpha.black20,
              backdropFilter: 'blur(20px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: theme.zIndex.modal,
              padding: theme.spacing.xl
            }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{
                background: theme.colors.neutral.white,
                borderRadius: theme.borderRadius['2xl'],
                maxWidth: '90vw',
                maxHeight: '90vh',
                overflow: 'hidden',
                boxShadow: theme.shadows['2xl'],
                position: 'relative'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  position: 'absolute',
                  top: theme.spacing.lg,
                  right: theme.spacing.lg,
                  width: '50px',
                  height: '50px',
                  borderRadius: theme.borderRadius.full,
                  background: theme.colors.alpha.white90,
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: `all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut}`,
                  zIndex: 1,
                  fontSize: '24px',
                  color: theme.colors.neutral.darkGray
                }}
              >
                <X size={24} />
              </button>
              
              <div style={{
                height: '400px',
                background: selectedItem.image,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold
              }}>
                {selectedItem.title}
              </div>
              
              <div style={{ padding: theme.spacing.xl }}>
                <h3 style={{
                  fontSize: theme.typography.fontSize['2xl'],
                  fontWeight: theme.typography.fontWeight.semibold,
                  marginBottom: theme.spacing.md
                }}>
                  {selectedItem.title}
                </h3>
                
                <p style={{
                  fontSize: theme.typography.fontSize.lg,
                  color: theme.colors.neutral.darkGray,
                  lineHeight: theme.typography.lineHeight.relaxed,
                  marginBottom: theme.spacing.lg
                }}>
                  {selectedItem.description}
                </p>
                
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: theme.spacing.sm,
                  marginBottom: theme.spacing.xl
                }}>
                  {selectedItem.tags.map((tag, idx) => (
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
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div style={{
                  display: 'flex',
                  gap: theme.spacing.md
                }}>
                  <Button 
                    variant="primary" 
                    fullWidth
                    onClick={() => {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      setSelectedItem(null);
                    }}
                  >
                    咨询类似项目
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedItem(null)}
                  >
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PortfolioSection>
  );
};