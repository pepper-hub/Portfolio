export interface Project {
  id: number
  name: string
  description: string
  tech: string[]
  link?: string
  emoji: string
}

export const projects: Project[] = [
  {
    id: 1,
    name: '车牌识别消除工具',
    description: '一个基于 **YOLOv8 + OpenCV** 的车牌识别消除工具，支持快速车牌检测与区域消除。同时集成 **IOPaint** 用于复杂场景的 AI 智能消除。',
    tech: ['Element Plus', 'Axios', 'Vite', 'Vue 3','FastAPI', 'YOLOv8', 'OpenCV', 'IOPaint'],
    link: 'https://github.com/pepper-hub/PlateReco-ImgRemover',
    emoji: '🚀',
  },
  {
    id: 2,
    name: '项目示例 2',
    description: '基于 Node.js 和 MongoDB 的全栈应用，包含用户认证、数据可视化等功能。',
    tech: ['Node.js', 'MongoDB', 'Express'],
    link: 'https://github.com/yourusername/project2',
    emoji: '💻',
  },
  {
    id: 3,
    name: '项目示例 3',
    description: '使用 Vue 3 和 Vite 构建的响应式管理后台，支持暗色模式和多语言。',
    tech: ['Vue', 'Vite', 'Element Plus'],
    link: 'https://github.com/yourusername/project3',
    emoji: '🎨',
  },
]
