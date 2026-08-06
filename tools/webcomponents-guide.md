# Web Components Slide Template System

## Overview

这是一个基于 Web Components 的 slide 模板系统，提供可重用的页头、页脚和内容组件，让创建一致性强的演示文稿变得更加简单。

## 文件结构

```
slides/
├── components.js              # Web Components 定义文件
├── webcomponent-demo-*.html   # 示例 slides
└── ...

tools/
├── slide-template-webcomponent.html  # 基础模板
└── webcomponents-guide.md            # 使用指南（本文件）
```

## 核心组件

### 1. `<slide-header>` 页头组件

支持的属性：
- `title`: 主标题文本
- `subtitle`: 副标题文本（可选）
- `type`: 页头样式类型
  - `default`: 标准样式（默认）
  - `hero`: 大标题居中样式
  - `minimal`: 紧凑样式

示例：
```html
<slide-header
    title="演示标题"
    subtitle="副标题"
    type="default">
</slide-header>
```

### 2. `<slide-content>` 内容容器组件

支持的属性：
- `layout`: 布局模式
  - `top`: 顶部对齐（默认）
  - `center`: 居中对齐
  - `hero`: Hero 样式（蓝色背景）
- `padding`: 内边距（默认 60px）

示例：
```html
<slide-content layout="top" padding="60px">
    <!-- 内容放在这里 -->
    <h2>章节标题</h2>
    <p>内容文本</p>
</slide-content>
```

### 3. `<slide-footer>` 页脚组件

支持的属性：
- `text`: 页脚文本
- `page`: 当前页码
- `total`: 总页数
- `logo`: Logo 图片路径（可选）

示例：
```html
<slide-footer
    text="演示名称"
    page="1"
    total="10"
    logo="images/logo.png">
</slide-footer>
```

## 使用步骤

### 1. 引入组件库

在每个 slide HTML 文件中引入组件定义：

```html
<script src="components.js"></script>
```

### 2. 使用基础模板

复制 `tools/slide-template-webcomponent.html` 作为新 slide 的起点。

### 3. 配置组件

根据需要修改组件的属性：

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Slide Title</title>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet">
    <script src="components.js"></script>
    <style>
        /* 基础样式 */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Noto Sans SC', sans-serif; overflow: hidden; margin: 0; padding: 0; width: 100vw; height: 100vh; background: #f8fafc; }
        .slide { width: 100vw; height: 100vh; background: white; padding: 0; display: flex; flex-direction: column; justify-content: flex-start; align-items: flex-start; }
    </style>
</head>
<body>
    <div class="slide">
        <slide-header title="你的标题" type="default"></slide-header>

        <slide-content layout="top">
            <!-- 你的内容 -->
        </slide-content>

        <slide-footer text="演示名称" page="1" total="10"></slide-footer>
    </div>
</body>
</html>
```

## 样式系统

### 内置样式类

组件自动提供以下样式类，可在 `<slide-content>` 内使用：

- `.steps` + `.step` + `.step-number` + `.step-content`: 步骤列表样式
- `.highlight`: 高亮文本样式
- `h2`, `h3`, `p`: 标准文本样式

### 自定义样式

如需额外样式，可在 `<style>` 标签中添加：

```html
<style>
    .custom-class {
        color: #3b82f6;
        font-weight: 600;
    }
</style>
```

## 示例文件

项目中包含以下示例文件：

1. `webcomponent-demo-hero.html` - Hero 风格页面
2. `webcomponent-demo-content.html` - 标准内容页面
3. `webcomponent-demo-usage.html` - 使用指南页面
4. `webcomponent-demo-benefits.html` - 优势展示页面

## 优势

### 相比传统方式的优势：

1. **可重用性**: 组件定义一次，多处使用
2. **一致性**: 自动保持设计系统的一致性
3. **可配置性**: 通过属性轻松定制
4. **可维护性**: 修改组件定义即可更新所有使用该组件的 slides
5. **减少重复**: 不再需要在每个 slide 中复制 CSS 和 HTML
6. **类型安全**: Web Components 提供属性验证

### 性能优势：

- 组件样式封装在 Shadow DOM 中，避免样式冲突
- 按需渲染，只有使用的组件才会被创建
- 浏览器原生支持，无需额外框架

## 扩展指南

### 创建新组件

在 `components.js` 中添加新的组件定义：

```javascript
class MyCustomComponent extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['my-attribute'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const myAttr = this.getAttribute('my-attribute') || 'default';

        this.shadowRoot.innerHTML = `
            <style>
                /* 组件样式 */
            </style>
            <div>
                <!-- 组件HTML -->
            </div>
        `;
    }
}

customElements.define('my-custom-component', MyCustomComponent);
```

### 更新现有组件

修改 `components.js` 中的组件定义，所有使用该组件的 slides 将自动更新。

## 兼容性

- 支持所有现代浏览器（Chrome, Firefox, Safari, Edge）
- 与现有的 slide 系统完全兼容
- 可与传统 HTML slides 混合使用