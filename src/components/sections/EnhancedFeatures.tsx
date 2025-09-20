import React, { useState } from 'react';
import styled from '@emotion/styled';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Palette, 
  Eye, 
  Smartphone, 
  Monitor, 
  Tablet,
  CheckCircle,
  ArrowRight,
  Star,
  Zap,
  Target,
  Lightbulb
} from 'lucide-react';
import { theme } from '../../styles/theme';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';

const FeaturesSection = styled.section`
  padding: ${theme.spacing['5xl']} ${theme.spacing.xl};
  background: linear-gradient(135deg, 
    ${theme.colors.neutral.white} 0%, 
    ${theme.colors.secondary.lightBlue} 30%,
    ${theme.colors.secondary.lightPink} 70%,
    ${theme.colors.neutral.white} 100%
  );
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

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: ${theme.spacing['2xl']};
  margin-bottom: ${theme.spacing['4xl']};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

const FeatureCard = styled(Card)`
  height: 100%;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: ${theme.shadows.xl};
  }
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  background: ${theme.colors.primary.gradient};
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${theme.spacing.lg};
  box-shadow: ${theme.shadows.gradient};
`;

const FeatureTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.neutral.charcoal};
  margin-bottom: ${theme.spacing.sm};
`;

const FeatureDescription = styled.p`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.neutral.darkGray};
  line-height: ${theme.typography.lineHeight.relaxed};
  margin-bottom: ${theme.spacing.lg};
`;

const FeatureList = styled.ul`
  list-style: none;
  margin-bottom: ${theme.spacing.lg};
`;

const FeatureListItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.neutral.darkGray};
`;

// 设计需求评估问卷组件
const QuestionnaireModal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${theme.colors.alpha.black20};
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: ${theme.zIndex.modal};
  padding: ${theme.spacing.xl};
`;

const QuestionnaireContent = styled(motion.div)`
  background: ${theme.colors.neutral.white};
  border-radius: ${theme.borderRadius['2xl']};
  padding: ${theme.spacing['2xl']};
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: ${theme.shadows['2xl']};
`;

const Question = styled.div`
  margin-bottom: ${theme.spacing.xl};
`;

const QuestionTitle = styled.h4`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.neutral.charcoal};
  margin-bottom: ${theme.spacing.md};
`;

const OptionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: ${theme.spacing.sm};
`;

const OptionButton = styled.button<{ selected: boolean }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.lg};
  border: 2px solid ${theme.colors.neutral.gray};
  background: ${theme.colors.neutral.white};
  font-size: ${theme.typography.fontSize.sm};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  cursor: pointer;
  
  ${props => props.selected && `
    border-color: ${theme.colors.primary.blue};
    background: ${theme.colors.alpha.primaryBlue10};
    color: ${theme.colors.primary.blue};
  `}
  
  &:hover {
    border-color: ${theme.colors.primary.blue};
    background: ${theme.colors.alpha.primaryBlue10};
  }
`;

// 色彩搭配实验室组件
const ColorLabModal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${theme.colors.alpha.black20};
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: ${theme.zIndex.modal};
  padding: ${theme.spacing.xl};
`;

const ColorLabContent = styled(motion.div)`
  background: ${theme.colors.neutral.white};
  border-radius: ${theme.borderRadius['2xl']};
  padding: ${theme.spacing['2xl']};
  max-width: 800px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: ${theme.shadows['2xl']};
`;

const ColorPalette = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};
`;

const ColorSwatch = styled.div<{ color: string; selected: boolean }>`
  width: 80px;
  height: 80px;
  background: ${props => props.color};
  border-radius: ${theme.borderRadius.lg};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  border: 3px solid ${props => props.selected ? theme.colors.primary.blue : 'transparent'};
  
  &:hover {
    transform: scale(1.1);
    box-shadow: ${theme.shadows.lg};
  }
`;

const PreviewArea = styled.div`
  background: ${theme.colors.neutral.lightGray};
  border-radius: ${theme.borderRadius.xl};
  padding: ${theme.spacing.xl};
  margin-bottom: ${theme.spacing.xl};
`;

// 响应式预览组件
const ResponsivePreview = styled.div`
  display: flex;
  gap: ${theme.spacing.lg};
  justify-content: center;
  margin-bottom: ${theme.spacing.xl};
  
  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    align-items: center;
  }
`;

const DeviceFrame = styled.div<{ device: 'mobile' | 'tablet' | 'desktop'; active: boolean }>`
  border: 3px solid ${props => props.active ? theme.colors.primary.blue : theme.colors.neutral.gray};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.md};
  background: ${theme.colors.neutral.white};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  
  ${props => {
    switch (props.device) {
      case 'mobile':
        return `width: 120px; height: 200px;`;
      case 'tablet':
        return `width: 160px; height: 200px;`;
      case 'desktop':
        return `width: 200px; height: 140px;`;
    }
  }}
  
  &:hover {
    border-color: ${theme.colors.primary.blue};
    transform: translateY(-4px);
  }
`;

interface QuestionnaireData {
  projectType: string;
  targetAudience: string;
  designStyle: string;
  colorPreference: string;
  budget: string;
  timeline: string;
}

const features = [
  {
    id: 'questionnaire',
    icon: Target,
    title: '设计需求智能评估',
    description: '通过专业问卷系统，精准分析您的设计需求，为您推荐最适合的设计方案和团队。',
    features: [
      '项目类型智能识别',
      '目标受众分析',
      '设计风格匹配',
      '预算方案建议',
      '时间规划优化'
    ]
  },
  {
    id: 'preview',
    icon: Eye,
    title: 'AR实时预览功能',
    description: '利用增强现实技术，让您在真实环境中预览设计效果，提前感受最终呈现。',
    features: [
      '3D模型实时渲染',
      '环境光照模拟',
      '多角度预览',
      '尺寸比例调整',
      '材质效果展示'
    ]
  },
  {
    id: 'styletest',
    icon: Lightbulb,
    title: '设计风格测试工具',
    description: '通过视觉偏好测试，帮助您发现最适合的设计风格，确保设计方向准确无误。',
    features: [
      '视觉偏好分析',
      '风格匹配算法',
      '个性化推荐',
      '趋势分析报告',
      '风格演变建议'
    ]
  },
  {
    id: 'tracking',
    icon: Zap,
    title: '项目进度可视化追踪',
    description: '实时掌握项目进展，透明化的进度管理让您随时了解设计状态和预期完成时间。',
    features: [
      '里程碑进度展示',
      '实时状态更新',
      '团队协作透明',
      '质量检查节点',
      '交付时间预测'
    ]
  },
  {
    id: 'knowledge',
    icon: Star,
    title: '设计知识库系统',
    description: '汇集行业最新趋势和设计理念，为您提供专业的设计指导和灵感来源。',
    features: [
      '行业趋势分析',
      '设计案例库',
      '技术文档中心',
      '最佳实践指南',
      '创意灵感收集'
    ]
  },
  {
    id: 'colorlab',
    icon: Palette,
    title: '色彩搭配实验室',
    description: '专业的色彩搭配工具，帮助您探索完美的色彩组合，打造独特的视觉体验。',
    features: [
      '色彩理论应用',
      '搭配方案生成',
      '色彩心理分析',
      '品牌色彩建议',
      '无障碍色彩检测'
    ]
  }
];

const colorPalettes = [
  { name: '经典蓝', colors: ['#0F4C75', '#3282B8', '#BBE1FA', '#E3F2FD'] },
  { name: '温暖橙', colors: ['#FF6B35', '#F7931E', '#FFD23F', '#FFF3E0'] },
  { name: '自然绿', colors: ['#2E7D32', '#4CAF50', '#81C784', '#E8F5E8'] },
  { name: '优雅紫', colors: ['#6A1B9A', '#9C27B0', '#CE93D8', '#F3E5F5'] },
  { name: '现代灰', colors: ['#263238', '#546E7A', '#90A4AE', '#ECEFF1'] }
];

export const EnhancedFeatures: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [questionnaireData, setQuestionnaireData] = useState<QuestionnaireData>({
    projectType: '',
    targetAudience: '',
    designStyle: '',
    colorPreference: '',
    budget: '',
    timeline: ''
  });
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [activeDevice, setActiveDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  const handleQuestionnaireChange = (field: keyof QuestionnaireData, value: string) => {
    setQuestionnaireData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleColorSelect = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) 
        ? prev.filter(c => c !== color)
        : [...prev, color].slice(0, 4)
    );
  };

  const generateAssessmentReport = (data: QuestionnaireData) => {
    // 根据选择生成专业建议
    let recommendations = '';
    let recommendedTeam = '';
    let estimatedPrice = '';
    let timeline = '';

    // 根据项目类型生成建议
    switch (data.projectType) {
      case '品牌设计':
        recommendations = '建议采用现代简约风格，注重品牌识别度和视觉冲击力。重点关注LOGO设计的可扩展性和VI系统的完整性。';
        recommendedTeam = '首席设计总监 岫杪 或 资深设计团队';
        estimatedPrice = '¥15,000 - 50,000';
        timeline = '2-4周';
        break;
      case '网站设计':
        recommendations = '注重用户体验和响应式设计，确保在各种设备上的完美展示。建议采用现代化的交互设计。';
        recommendedTeam = '资深设计团队 或 经典设计组';
        estimatedPrice = '¥8,000 - 25,000';
        timeline = '3-6周';
        break;
      case '移动应用':
        recommendations = '专注于用户界面的直观性和操作流程的简化，遵循平台设计规范。';
        recommendedTeam = '资深设计团队';
        estimatedPrice = '¥12,000 - 35,000';
        timeline = '4-8周';
        break;
      default:
        recommendations = '我们将根据您的具体需求提供定制化的设计方案，确保最佳的视觉效果和用户体验。';
        recommendedTeam = '根据项目复杂度推荐合适团队';
        estimatedPrice = '¥5,000 - 30,000';
        timeline = '1-6周';
    }

    // 根据目标受众调整建议
    if (data.targetAudience === '18-25岁') {
      recommendations += ' 建议使用年轻化、活力的设计元素，色彩可以更加鲜明大胆。';
    } else if (data.targetAudience === '46-55岁') {
      recommendations += ' 建议采用稳重、专业的设计风格，注重信息的清晰传达。';
    }

    return {
      recommendations,
      recommendedTeam,
      estimatedPrice,
      timeline
    };
  };

  const openFeature = (featureId: string) => {
    setActiveModal(featureId);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <FeaturesSection id="enhanced-features">
      <Container>
        <SectionHeader>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            viewport={{ once: true }}
          >
            <SectionTitle>增值功能扩展</SectionTitle>
            <SectionSubtitle>
              探索我们的创新工具和智能功能，为您的设计项目提供更专业、更高效的解决方案。
              每一个功能都经过精心设计，旨在提升您的设计体验。
            </SectionSubtitle>
          </motion.div>
        </SectionHeader>

        <FeaturesGrid>
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.4, 0, 0.2, 1] 
              }}
              viewport={{ once: true }}
            >
              <FeatureCard>
                <CardContent>
                  <FeatureIcon>
                    <feature.icon size={32} color="white" />
                  </FeatureIcon>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                  
                  <FeatureList>
                    {feature.features.map((item, idx) => (
                      <FeatureListItem key={idx}>
                        <CheckCircle size={16} color={theme.colors.functional.success} />
                        {item}
                      </FeatureListItem>
                    ))}
                  </FeatureList>
                  
                  <Button 
                    variant="outline" 
                    fullWidth
                    onClick={() => openFeature(feature.id)}
                  >
                    体验功能 <ArrowRight size={16} />
                  </Button>
                </CardContent>
              </FeatureCard>
            </motion.div>
          ))}
        </FeaturesGrid>
      </Container>

      {/* 设计需求评估问卷 */}
      <AnimatePresence>
        {activeModal === 'questionnaire' && (
          <QuestionnaireModal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <QuestionnaireContent
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 style={{ marginBottom: theme.spacing.xl, textAlign: 'center' }}>
                设计需求智能评估
              </h3>
              
              <Question>
                <QuestionTitle>1. 您的项目类型是？</QuestionTitle>
                <OptionGrid>
                  {['品牌设计', '网站设计', '移动应用', '印刷品', '包装设计', '其他'].map(option => (
                    <OptionButton
                      key={option}
                      selected={questionnaireData.projectType === option}
                      onClick={() => handleQuestionnaireChange('projectType', option)}
                    >
                      {option}
                    </OptionButton>
                  ))}
                </OptionGrid>
              </Question>

              <Question>
                <QuestionTitle>2. 目标受众年龄段？</QuestionTitle>
                <OptionGrid>
                  {['18-25岁', '26-35岁', '36-45岁', '46-55岁', '55岁以上', '全年龄段'].map(option => (
                    <OptionButton
                      key={option}
                      selected={questionnaireData.targetAudience === option}
                      onClick={() => handleQuestionnaireChange('targetAudience', option)}
                    >
                      {option}
                    </OptionButton>
                  ))}
                </OptionGrid>
              </Question>

              <Question>
                <QuestionTitle>3. 偏好的设计风格？</QuestionTitle>
                <OptionGrid>
                  {['现代简约', '经典优雅', '活力时尚', '专业商务', '创意个性', '不确定'].map(option => (
                    <OptionButton
                      key={option}
                      selected={questionnaireData.designStyle === option}
                      onClick={() => handleQuestionnaireChange('designStyle', option)}
                    >
                      {option}
                    </OptionButton>
                  ))}
                </OptionGrid>
              </Question>

              <div style={{ 
                display: 'flex', 
                gap: theme.spacing.md, 
                marginTop: theme.spacing.xl 
              }}>
                <Button variant="outline" fullWidth onClick={closeModal}>
                  取消
                </Button>
                <Button 
                  variant="primary" 
                  fullWidth
                  onClick={() => {
                    // 生成评估报告
                    const report = generateAssessmentReport(questionnaireData);
                    
                    // 创建并下载PDF报告
                    const reportContent = `
天谕设计 - 设计需求评估报告

项目类型: ${questionnaireData.projectType || '未选择'}
目标受众: ${questionnaireData.targetAudience || '未选择'}
设计风格: ${questionnaireData.designStyle || '未选择'}
色彩偏好: ${questionnaireData.colorPreference || '未选择'}
预算范围: ${questionnaireData.budget || '未选择'}
时间要求: ${questionnaireData.timeline || '未选择'}

=== 专业建议 ===
${report.recommendations}

=== 推荐团队 ===
${report.recommendedTeam}

=== 预估报价 ===
${report.estimatedPrice}

=== 项目周期 ===
${report.timeline}

感谢您选择天谕设计！
联系我们：chenjingqiu66@gmail.com
电话：+1 (929) 237-1860
                    `;
                    
                    // 创建并下载文本文件
                    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = `天谕设计-评估报告-${new Date().toLocaleDateString()}.txt`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(url);
                    
                    setActiveModal(null);
                  }}
                >
                  获取评估报告
                </Button>
              </div>
            </QuestionnaireContent>
          </QuestionnaireModal>
        )}
      </AnimatePresence>

      {/* 色彩搭配实验室 */}
      <AnimatePresence>
        {activeModal === 'colorlab' && (
          <ColorLabModal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <ColorLabContent
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 style={{ marginBottom: theme.spacing.xl, textAlign: 'center' }}>
                色彩搭配实验室
              </h3>
              
              <div style={{ marginBottom: theme.spacing.xl }}>
                <h4 style={{ marginBottom: theme.spacing.md }}>选择色彩方案</h4>
                {colorPalettes.map(palette => (
                  <div key={palette.name} style={{ marginBottom: theme.spacing.lg }}>
                    <p style={{ marginBottom: theme.spacing.sm, fontWeight: 500 }}>
                      {palette.name}
                    </p>
                    <ColorPalette>
                      {palette.colors.map(color => (
                        <ColorSwatch
                          key={color}
                          color={color}
                          selected={selectedColors.includes(color)}
                          onClick={() => handleColorSelect(color)}
                        />
                      ))}
                    </ColorPalette>
                  </div>
                ))}
              </div>

              <PreviewArea>
                <h4 style={{ marginBottom: theme.spacing.md }}>预览效果</h4>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                  gap: theme.spacing.sm,
                  padding: theme.spacing.lg,
                  background: selectedColors[0] || theme.colors.neutral.white,
                  borderRadius: theme.borderRadius.lg
                }}>
                  {selectedColors.slice(1).map((color, index) => (
                    <div
                      key={index}
                      style={{
                        height: '60px',
                        background: color,
                        borderRadius: theme.borderRadius.md
                      }}
                    />
                  ))}
                </div>
              </PreviewArea>

              <div style={{ 
                display: 'flex', 
                gap: theme.spacing.md 
              }}>
                <Button variant="outline" fullWidth onClick={closeModal}>
                  关闭
                </Button>
                <Button variant="primary" fullWidth>
                  保存配色方案
                </Button>
              </div>
            </ColorLabContent>
          </ColorLabModal>
        )}
      </AnimatePresence>

      {/* 响应式预览 */}
      <AnimatePresence>
        {activeModal === 'preview' && (
          <QuestionnaireModal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <QuestionnaireContent
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 style={{ marginBottom: theme.spacing.xl, textAlign: 'center' }}>
                响应式设计预览
              </h3>
              
              <ResponsivePreview>
                <DeviceFrame 
                  device="mobile" 
                  active={activeDevice === 'mobile'}
                  onClick={() => setActiveDevice('mobile')}
                >
                  <Smartphone size={24} color={activeDevice === 'mobile' ? theme.colors.primary.blue : theme.colors.neutral.gray} />
                  <p style={{ fontSize: '12px', marginTop: '8px', textAlign: 'center' }}>手机</p>
                </DeviceFrame>
                
                <DeviceFrame 
                  device="tablet" 
                  active={activeDevice === 'tablet'}
                  onClick={() => setActiveDevice('tablet')}
                >
                  <Tablet size={24} color={activeDevice === 'tablet' ? theme.colors.primary.blue : theme.colors.neutral.gray} />
                  <p style={{ fontSize: '12px', marginTop: '8px', textAlign: 'center' }}>平板</p>
                </DeviceFrame>
                
                <DeviceFrame 
                  device="desktop" 
                  active={activeDevice === 'desktop'}
                  onClick={() => setActiveDevice('desktop')}
                >
                  <Monitor size={24} color={activeDevice === 'desktop' ? theme.colors.primary.blue : theme.colors.neutral.gray} />
                  <p style={{ fontSize: '12px', marginTop: '8px', textAlign: 'center' }}>桌面</p>
                </DeviceFrame>
              </ResponsivePreview>

              <PreviewArea>
                <h4 style={{ marginBottom: theme.spacing.md }}>
                  {activeDevice === 'mobile' && '移动端预览'}
                  {activeDevice === 'tablet' && '平板端预览'}
                  {activeDevice === 'desktop' && '桌面端预览'}
                </h4>
                <div style={{
                  height: '200px',
                  background: theme.colors.primary.gradient,
                  borderRadius: theme.borderRadius.lg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: theme.typography.fontSize.lg
                }}>
                  {activeDevice === 'mobile' && '移动端布局展示'}
                  {activeDevice === 'tablet' && '平板端布局展示'}
                  {activeDevice === 'desktop' && '桌面端布局展示'}
                </div>
              </PreviewArea>

              <Button variant="primary" fullWidth onClick={closeModal}>
                关闭预览
              </Button>
            </QuestionnaireContent>
          </QuestionnaireModal>
        )}
      </AnimatePresence>

      {/* 其他功能的简单模态框 */}
      <AnimatePresence>
        {activeModal && !['questionnaire', 'colorlab', 'preview'].includes(activeModal) && (
          <QuestionnaireModal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <QuestionnaireContent
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ textAlign: 'center', padding: theme.spacing.xl }}>
                <h3 style={{ marginBottom: theme.spacing.lg }}>
                  {features.find(f => f.id === activeModal)?.title}
                </h3>
                <p style={{ marginBottom: theme.spacing.xl, color: theme.colors.neutral.darkGray }}>
                  此功能正在开发中，敬请期待！我们将为您带来更加智能和便捷的设计体验。
                </p>
                <Button variant="primary" onClick={closeModal}>
                  了解更多
                </Button>
              </div>
            </QuestionnaireContent>
          </QuestionnaireModal>
        )}
      </AnimatePresence>
    </FeaturesSection>
  );
};