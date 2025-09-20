import React from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'gradient';
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

const StyledCard = styled(motion.div)<{
  variant?: 'default' | 'glass' | 'gradient';
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}>`
  border-radius: ${theme.borderRadius.xl};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  position: relative;
  overflow: hidden;
  
  /* 内边距变体 */
  ${(props) => {
    const { padding } = props;
    switch (padding) {
      case 'sm':
        return `padding: ${theme.spacing.md};`;
      case 'lg':
        return `padding: ${theme.spacing['2xl']};`;
      default:
        return `padding: ${theme.spacing.lg};`;
    }
  }}
  
  /* 样式变体 */
  ${(props) => {
    const { variant } = props;
    switch (variant) {
      case 'glass':
        return `
          background: ${theme.colors.alpha.white90};
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid ${theme.colors.alpha.black10};
          box-shadow: ${theme.shadows.lg};
        `;
      case 'gradient':
        return `
          background: ${theme.colors.primary.gradient};
          color: ${theme.colors.neutral.white};
          box-shadow: ${theme.shadows.gradient};
          
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: ${theme.colors.primary.gradientReverse};
            opacity: 0;
            transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
          }
          
          &:hover::before {
            opacity: 1;
          }
          
          & > * {
            position: relative;
            z-index: 1;
          }
        `;
      default:
        return `
          background: ${theme.colors.neutral.white};
          border: 1px solid ${theme.colors.neutral.gray};
          box-shadow: ${theme.shadows.md};
        `;
    }
  }}
  
  /* 悬停效果 */
  ${(props) => {
    const { hover, onClick } = props;
    return (hover || onClick) && `
      cursor: pointer;
      
      &:hover {
        transform: translateY(-4px);
        box-shadow: ${theme.shadows.xl};
      }
      
      &:active {
        transform: translateY(-2px);
      }
    `;
  }}
`;

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1
  },
  hover: {
    y: -4
  }
};

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  hover = false,
  padding = 'md',
  className,
  onClick,
  ...props
}) => {
  return (
    <StyledCard
      variant={variant}
      padding={padding}
      className={className}
      onClick={onClick}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={hover || onClick ? "hover" : undefined}
      {...props}
    >
      {children}
    </StyledCard>
  );
};

// 卡片标题组件
export const CardTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: inherit;
  margin-bottom: ${theme.spacing.sm};
  line-height: ${theme.typography.lineHeight.tight};
`;

// 卡片描述组件
export const CardDescription = styled.p`
  font-size: ${theme.typography.fontSize.base};
  color: inherit;
  opacity: 0.8;
  line-height: ${theme.typography.lineHeight.relaxed};
  margin-bottom: ${theme.spacing.md};
`;

// 卡片内容组件
export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

// 卡片操作区域
export const CardActions = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.lg};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;