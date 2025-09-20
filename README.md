# 天谕设计 - 专业设计服务展示网站

## 项目简介

天谕设计是一个现代化的设计服务展示网站，采用React + TypeScript + Vite技术栈构建。网站展示了天谕设计公司的专业服务、设计师团队、作品案例和增值功能。

## 功能特色

### 🏢 核心模块
- **公司简介**：高级商务风格展示，体现专业形象
- **设计师分级体系**：三层专业团队展示（首席设计总监、资深设计团队、经典设计组）
- **作品展示画廊**：分类筛选、全屏浏览、精美案例展示
- **智能联系系统**：专属客服信息、直接联系方式

### 🎯 增值功能
- **设计需求智能评估**：专业问卷系统，生成评估报告
- **AR实时预览功能**：增强现实技术预览设计效果
- **设计风格测试工具**：视觉偏好分析和风格匹配
- **项目进度可视化追踪**：实时项目状态管理
- **设计知识库系统**：行业趋势和最佳实践指南
- **色彩搭配实验室**：专业色彩搭配工具

### 🎨 设计特色
- **蓝粉渐变商务色系**：基于Pantone专业色彩标准
- **苹果官网级交互体验**：流畅动画和精致细节
- **完全响应式设计**：完美适配所有设备
- **现代化UI组件**：毛玻璃效果、渐变背景、动画过渡

## 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Emotion (CSS-in-JS)
- **动画库**：Framer Motion
- **图标库**：Lucide React
- **部署平台**：GitHub Pages

## 本地开发

### 环境要求
- Node.js 16+
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:5173 查看网站

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 部署到GitHub Pages

### 1. 创建GitHub仓库
1. 在GitHub上创建新仓库，建议命名为 `tianyu-design`
2. 将本地代码推送到GitHub仓库

### 2. 配置仓库设置
1. 进入仓库的 Settings 页面
2. 找到 Pages 设置
3. Source 选择 "Deploy from a branch"
4. Branch 选择 "gh-pages"

### 3. 更新配置文件
在 `package.json` 中更新 homepage 字段：
```json
"homepage": "https://你的用户名.github.io/tianyu-design"
```

### 4. 部署网站
```bash
npm run deploy
```

部署成功后，网站将在以下地址访问：
- `https://你的用户名.github.io/tianyu-design`

### 建议的仓库命名
为了更好地体现天谕设计的品牌，建议使用以下命名：
- `tianyu-design` (推荐)
- `tianyudesign`
- `tianyu-studio`
- `ty-design`

## 项目结构

```
tianyu-design/
├── public/                 # 静态资源
├── src/
│   ├── components/         # React组件
│   │   ├── layout/        # 布局组件
│   │   ├── sections/      # 页面区块组件
│   │   └── ui/            # 通用UI组件
│   ├── styles/            # 样式文件
│   │   ├── theme.ts       # 主题配置
│   │   └── GlobalStyles.tsx # 全局样式
│   ├── App.tsx            # 主应用组件
│   └── main.tsx           # 应用入口
├── package.json           # 项目配置
├── vite.config.ts         # Vite配置
└── README.md              # 项目文档
```

## 联系信息

- **专属客服**：陈境秋
- **邮箱**：chenjingqiu66@gmail.com
- **电话**：+1 (929) 237-1860

## 开发团队

### 首席设计总监
- **岫杪**：¥1,500-3,000/小时

### 资深设计团队
- **陈氏设计组**：¥800-1,500/小时

### 经典设计组
- **夏氏设计组**：¥300-800/小时

## 许可证

本项目仅供天谕设计公司使用。

---

**天谕设计** - 用前沿设计语言诠释商业价值与艺术美学的完美平衡
