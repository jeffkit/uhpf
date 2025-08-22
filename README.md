# 通用HTML演示播放器框架

一个基于HTML的通用演示播放器框架，支持配置驱动的幻灯片管理和流畅的演示体验。

## 🎯 核心特性

- ✅ **通用框架**：适用于任何HTML演示内容
- ✅ **配置驱动**：通过JS配置文件管理幻灯片顺序
- ✅ **响应式缩放**：自动适配任意屏幕尺寸
- ✅ **键盘导航**：方向键和空格键控制翻页
- ✅ **模式切换**：演示模式和交互模式切换
- ✅ **智能预加载**：相邻幻灯片预加载提升体验
- ✅ **URL锚点**：支持直接链接到特定幻灯片
- ✅ **向后兼容**：支持现有简单配置格式
- ✅ **无需服务器**：直接双击打开，避免CORS问题

## 📁 项目结构

```
presentation-framework/
├── index.html              # 演示播放器主文件
├── slides.js              # 演示配置文件
├── slides/                # 幻灯片目录
│   ├── welcome.html       # 欢迎页面
│   ├── getting-started.html # 入门指南
│   └── images/            # 图片资源目录
├── slide-template.html    # 幻灯片模板
├── tools/                 # 导出工具
│   └── README.md         # 工具说明
├── CLAUDE.md             # 开发指南
└── README.md             # 项目说明
```

## 🔧 配置说明

### 基本配置

编辑 `slides.js` 文件配置你的演示：

```javascript
window.presentationConfig = {
  // 演示元数据
  meta: {
    title: "Your Presentation Title", // 设置浏览器标签页标题
    language: "en" // 设置HTML文档语言 (en, zh-CN, fr, etc.)
  },
  
  // 幻灯片序列
  slides: [
    "slides/slide1.html",
    "slides/slide2.html",
    "slides/slide3.html"
  ]
};
```

### 向后兼容配置

也支持简单的数组格式：

```javascript
window.slidesConfig = [
  "slides/slide1.html", 
  "slides/slide2.html"
];
```

## 🎮 使用方法

### 开始演示
直接双击 `index.html` 文件即可开始演示，无需启动服务器。

### 键盘控制
- `←` `→` 方向键：上一页/下一页
- `空格键`：下一页
- `Esc`：退出全屏（如果支持）

### 模式切换
点击右上角按钮在演示模式和交互模式之间切换：
- **演示模式**：键盘导航，适合演示
- **交互模式**：可选择文本，适合查看内容

## 📝 创建幻灯片

### 1. 使用模板
复制 `slide-template.html` 作为新幻灯片的起点。

### 2. 幻灯片规范
- 使用自包含的HTML文件，内嵌CSS样式
- 标准尺寸：1280x720 像素
- 内容必须适配720px视口高度
- 图片放在 `slides/images/` 目录

### 3. 添加到配置
在 `slides.js` 的 `slides` 数组中添加新文件路径。

## 🛠 管理幻灯片

### 插入新幻灯片
1. 在 `slides/` 目录创建新HTML文件
2. 在 `slides.js` 配置中添加文件路径
3. 刷新页面即可看到效果

### 调整顺序
直接在 `slides.js` 中重新排列数组元素。

### 删除幻灯片
从 `slides.js` 配置中移除对应条目。

## 📤 导出功能

项目提供多种导出格式：

```bash
# PDF导出（高质量）
pnpm run export-pdf

# PowerPoint导出（可编辑）  
pnpm run export-pptx

# PNG图片导出
pnpm run export-images
```

详见 `tools/README.md`。

## 🔄 快速开始新演示

1. 复制整个项目目录
2. 替换 `slides/` 目录中的HTML文件
3. 更新 `slides.js` 配置
4. 添加图片到 `slides/images/`
5. 双击 `index.html` 开始演示

## 🎨 自定义样式

每个幻灯片都是独立的HTML文件，可以：
- 自定义CSS样式
- 添加交互元素
- 嵌入媒体内容
- 使用JavaScript增强功能

## 📚 技术特性

- **自动缩放**：幻灯片自动缩放适配任意屏幕
- **预加载机制**：智能预加载相邻幻灯片
- **内存管理**：自动清理不需要的幻灯片
- **错误处理**：优雅处理加载失败的幻灯片
- **性能优化**：最小化DOM操作和重绘

## 🔧 浏览器兼容性

支持所有现代浏览器：
- Chrome 60+
- Firefox 55+  
- Safari 12+
- Edge 79+

## 📄 许可证

MIT License - 可自由使用和修改。