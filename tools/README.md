# 导出工具说明

这个目录包含了所有用于导出HTML演示文稿的工具脚本。

## 🛠️ 工具文件

### Node.js 脚本
- **`export-images-only.js`** - 使用Playwright导出高清PNG截图

### Python 脚本  
- **`export-to-pdf.py`** - 将PNG图片合并为单个PDF文件
- **`export-to-pptx.py`** - 将PNG图片转换为PowerPoint演示文稿

### 模板文件
- **`slide-template.html`** - 新幻灯片的基础模板，包含响应式设计和统一样式

## 🚀 使用方式

从项目根目录运行：

```bash
# 一键导出PDF（推荐）
pnpm run export-pdf

# 一键导出PPTX
pnpm run export-pptx

# 仅导出高清截图
pnpm run export-images
```

## 🔧 工具特性

### export-images-only.js
- ✅ 2倍高DPI截图（deviceScaleFactor: 2）
- ✅ 智能动画检测和等待
- ✅ 自动图片加载检测
- ✅ 使用WebKit浏览器（更轻量）

### export-to-pdf.py
- ✅ 直接从PNG生成PDF
- ✅ 高分辨率输出（144 DPI）
- ✅ 自动RGB颜色转换
- ✅ 文件大小优化

### export-to-pptx.py
- ✅ 16:9宽屏比例
- ✅ 每张幻灯片填充整页
- ✅ 兼容PowerPoint/Keynote
- ✅ 可编辑的演示文稿

## 📁 输出文件

所有导出文件保存在项目根目录：
- `exported-slides/` - PNG截图目录
- `完整演示文稿.pdf` - PDF文档
- `完整演示文稿.pptx` - PowerPoint文档

## 🐛 故障排除

### Playwright安装问题
```bash
pnpx playwright install webkit
```

### Python依赖问题
```bash
pip3 install Pillow python-pptx
```