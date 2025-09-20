import React from 'react';
import styled from '@emotion/styled';
import { theme } from '../../styles/theme';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

const StyledButton = styled.button<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  font-family: ${theme.typography.fontFamily.primary};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${theme.borderRadius.lg};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeInOut};
  cursor: pointer;
  position: relative;
  overflow: hidden;
  white-space: nowrap;
  
  /* 尺寸变体 */
  ${(props) => {
    const { size } = props;
    switch (size) {
      case 'sm':
        return `
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          font-size: ${theme.typography.fontSize.sm};
          min-height: 36px;
        `;
      case 'lg':
        return `
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          font-size: ${theme.typography.fontSize.lg};
          min-height: 56px;
        `;
      default:
        return `
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          font-size: ${theme.typography.fontSize.base};
          min-height: 44px;
        `;
    }
  }}
  
  /* 样式变体 */
  ${(props) => {
    const { variant } = props;
    switch (variant) {
      case 'primary':
        return `
          background: ${theme.colors.primary.gradient};
          color: ${theme.colors.neutral.white};
          box-shadow: ${theme.shadows.gradient};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.primary.gradientReverse};
            transform: translateY(-2px);
            box-shadow: ${theme.shadows.xl};
          }
          
          &:active:not(:disabled) {
            transform: translateY(0);
          }
        `;
      case 'secondary':
        return `
          background: ${theme.colors.neutral.white};
          color: ${theme.colors.primary.blue};
          border: 2px solid ${theme.colors.primary.blue};
          box-shadow: ${theme.shadows.md};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.alpha.primaryBlue10};
            transform: translateY(-2px);
            box-shadow: ${theme.shadows.lg};
          }
        `;
      case 'outline':
        return `
          background: transparent;
          color: ${theme.colors.primary.blue};
          border: 1px solid ${theme.colors.primary.blue};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.alpha.primaryBlue10};
            border-color: ${theme.colors.primary.pink};
            color: ${theme.colors.primary.pink};
          }
        `;
      case 'ghost':
        return `
          background: transparent;
          color: ${theme.colors.neutral.darkGray};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.alpha.primaryBlue10};
            color: ${theme.colors.primary.blue};
          }
        `;
      default:
        return `
          background: ${theme.colors.primary.gradient};
          color: ${theme.colors.neutral.white};
          box-shadow: ${theme.shadows.gradient};
        `;
    }
  }}
  
  /* 全宽 */
  ${(props) => {
    const { fullWidth } = props;
    return fullWidth && `width: 100%;`;
  }}
  
  /* 禁用状态 */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
  
  /* 加载状态 */
  ${(props) => {
    const { loading } = props;
    return loading && `
      pointer-events: none;
      
      &::after {
        content: '';
        position: absolute;
        width: 16px;
        height: 16px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `;
  }}
  
  /* 焦点状态 */
  &:focus-visible {
    outline: 2px solid ${theme.colors.primary.blue};
    outline-offset: 2px;
  }
`;

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  children,
  onClick,
  type = 'button',
  className,
  ...props
}) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
      className={className}
      {...props}
    >
      {loading ? '' : children}
    </StyledButton>
  );
};