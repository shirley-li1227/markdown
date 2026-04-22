# Markdown 笔记应用

一个现代化的 Markdown 笔记编辑器，具有实时预览和数据持久化功能。

## ✨ 功能特性

- 🎨 **现代化界面设计** - 深色/浅色主题自动切换
- 📝 **实时 Markdown 预览** - 编辑时立即看到效果
- 🔍 **智能搜索** - 快速查找笔记
- 💾 **自动保存** - LocalStorage 数据持久化
- 🎯 **代码高亮** - 支持多种编程语言语法高亮
- 📱 **响应式布局** - 适配各种屏幕尺寸

## 🚀 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **Markdown 解析**: react-markdown
- **代码高亮**: react-syntax-highlighter
- **样式方案**: 纯 CSS + CSS Variables
- **数据存储**: LocalStorage

## 📦 安装和运行

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

访问 http://localhost:5174/

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 🎯 使用说明

### 创建笔记
1. 点击左侧边栏的 **"+ New Note"** 按钮
2. 在左侧编辑器中开始编写 Markdown

### 编辑笔记
- 在左侧编辑器区域输入 Markdown 文本
- 右侧会实时显示渲染后的效果
- 标题会自动从第一行提取

### 管理笔记
- **搜索**: 使用搜索框快速查找笔记
- **删除**: 点击笔记右上角的 × 按钮
- **切换**: 点击笔记列表中的项目

### Markdown 语法示例

```markdown
# 一级标题

## 二级标题

**粗体文本** 和 *斜体文本*

- 列表项 1
- 列表项 2

[链接文本](https://example.com)

`行内代码`

```javascript
// 代码块
function hello() {
  console.log('Hello, World!');
}
```

> 引用文本

| 列1 | 列2 |
|-----|-----|
| A   | B   |
```

## 🎨 主题定制

应用使用 CSS 变量定义颜色主题，可以在 `src/index.css` 中自定义：

```css
:root {
  --primary: #6366f1;
  --bg-primary: #ffffff;
  --text-primary: #111827;
  /* ... 更多变量 */
}
```

## 📁 项目结构

```
src/
├── components/
│   ├── NoteList.tsx          # 笔记列表组件
│   └── MarkdownPreview.tsx   # Markdown 预览组件
├── types/
│   └── index.ts              # TypeScript 类型定义
├── utils/
│   └── storage.ts            # LocalStorage 工具
├── App.tsx                   # 主应用组件
├── App.css                   # 应用样式
└── index.css                 # 全局样式
```

## 🔧 开发

### 代码规范
项目使用 ESLint 和 TypeScript 进行代码质量控制。

### 类型安全
所有组件都使用 TypeScript 编写，确保类型安全。

## 📝 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

Made with ❤️ using React + TypeScript + Vite
