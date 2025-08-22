# JS配置驱动的PPT系统

## 🎯 优势

- ✅ **易于管理**：使用语义化文件名，便于理解和维护
- ✅ **灵活插入**：只需修改配置文件即可调整顺序或插入页面
- ✅ **无需重命名**：不再需要重命名大量文件
- ✅ **支持直接打开**：使用JS配置文件，避免CORS问题
- ✅ **结构清晰**：配置文件清楚显示整个演示的结构

## 📁 文件结构

```
vibe-coding-to-working/
├── index.html                      # 播放器主页
├── slides.js                       # JS配置文件（定义顺序和映射）
├── slides.json                     # JSON配置文件（备用）
├── README.md                       # 说明文档
├── title.html                      # 标题页
├── problem-lost-flow.html          # 问题分析
├── part1-vibe-coding-intro.html    # 第一部分介绍
├── software3.0-paradigm.html       # Software 3.0范式
├── paradigm-comparison.html        # 范式对比
├── agentic-system.html             # Agentic系统
├── vibe-coding-practice.html       # Vibe Coding实践
├── part2-vibe-working-intro.html   # 第二部分介绍
├── coding-to-working.html          # 从编码到工作
├── vibe-working-core.html          # Vibe Working核心
├── part3-ai-leadership-intro.html  # 第三部分介绍
├── ai-leadership-definition.html   # AI领导力定义
├── cognitive-gap.html              # 认知鸿沟
├── know-your-ai.html               # 知人善任
├── goal-setting.html               # 目标设定
├── process-management.html         # 过程管理
└── result-evaluation.html          # 结果验收
```

## 🔧 如何使用

### 插入新页面

1. 创建新的HTML文件，例如：`new-concept.html`
2. 编辑 `slides.js`，在合适位置插入文件名：
   ```javascript
   window.slidesConfig = [
     "title.html",
     "problem-lost-flow.html",
     "new-concept.html",  // 新插入的页面
     "part1-vibe-coding-intro.html",
     // ... 其他页面
   ];
   ```
3. 保存配置文件，刷新页面即可

### 调整页面顺序

直接在 `slides.js` 中拖拽调整数组元素顺序即可，无需重命名文件。

### 删除页面

从 `slides.js` 中移除对应文件名即可（文件可保留作备用）。

## 🎮 播放器功能

- **键盘控制**：`←` `→` 方向键或空格键翻页
- **循环播放**：最后一页后回到第一页
- **URL锚点**：支持直接跳转到特定页面
- **全屏播放**：自动适配屏幕尺寸
- **预加载**：提升翻页体验

## 🚀 演示

**直接双击** `index.html` 即可开始演示。使用键盘控制翻页，体验流畅的演示效果。

💡 **无需启动服务器**：现在使用JS配置文件，可以直接双击打开！

## 💡 未来扩展

- 可以添加幻灯片分组（章节）
- 支持幻灯片模板
- 添加演讲者备注
- 支持动画效果配置
