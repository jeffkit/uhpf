# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Developer Information

**Project Owner**: jeffkit
- **Name**: jeffkit
- **Email**: bbmyth@gmail.com
- **GitHub**: https://github.com/jeffkit
- **Repository**: https://github.com/jeffkit/html-slide-player

When creating or updating package.json files, use the above information for:
- `author` field: "jeffkit <bbmyth@gmail.com>"
- `repository.url`: "https://github.com/jeffkit/[repository-name].git"
- `homepage`: "https://github.com/jeffkit/[repository-name]#readme"
- `bugs.url`: "https://github.com/jeffkit/[repository-name]/issues"

## Project Overview

This is a **universal HTML-based presentation player framework**.

## Architecture

### Core Components
- **index.html**: Main presentation player with fullscreen slide display, keyboard navigation, and mode switching
- **slides.js**: Configuration file defining slide order as a simple array of HTML filenames with `slides/` prefix
- **slides/**: Directory containing all slide HTML files and images
- **slides/images/**: Directory containing all presentation images and assets
- **Individual slide files**: Self-contained HTML files in `slides/` directory with embedded styles

### Presentation System
The system uses a config-driven approach where:
- All slides are listed in `slides.js` as an array of filenames with `slides/` prefix
- The main player loads slides dynamically in iframes from the `slides/` directory
- Slides are scaled automatically to fit any screen size (original size: 1280x720)
- Supports both presentation mode (keyboard navigation) and interaction mode (text selection)

### Slide Structure
Each slide follows a consistent pattern:
- Self-contained HTML with embedded CSS
- Uses Noto Sans SC font family
- Standardized dimensions (1280x720)
- Consistent color scheme and component styling
- **CRITICAL**: All content must fit within the 720px viewport height - no content should extend beyond this boundary
- **CRITICAL**: New slides must match the exact color scheme of existing slides:
  - Header gradient: `rgba(30, 64, 175, 0.95)` to `rgba(6, 182, 212, 0.95)`
  - Primary blue: `#1d4ed8`
  - Secondary blue: `#3b82f6`
  - Icon blue: `#5c6bc0`
  - Case text background: `#f0f2ff` with `#7986cb` border
  - Other UI elements should follow the established blue color palette

## Development Workflow

### Adding New Slides
1. Create new HTML file with descriptive filename in the `slides/` directory (e.g., `slides/new-concept.html`)
2. Add filename with `slides/` prefix to `slides.js` array in desired position (e.g., `"slides/new-concept.html"`)
3. Place any images in the `slides/images/` directory and reference them as `images/filename.jpg`
4. No need to rename existing files or restart any services

### Reordering Slides
- Simply reorder filenames in the `slides.js` array
- Changes take effect immediately on page refresh

### Testing
- Double-click `index.html` to start presentation (no server required)
- Use arrow keys or space for navigation in presentation mode
- Click mode button to switch between presentation and interaction modes

### Exporting Presentations
- **PDF Export**: `pnpm run export-pdf` - High-quality PDF from PNG screenshots
- **PowerPoint Export**: `pnpm run export-pptx` - Editable PPTX format
- **Screenshots Only**: `pnpm run export-images` - PNG images for manual use

### Key Features
- **Keyboard Navigation**: ←/→ arrows and space bar for slide changes
- **Mode Switching**: Toggle between presentation mode (navigation) and interaction mode (text selection)
- **Auto-scaling**: Slides automatically scale to fit any screen size
- **Preloading**: Adjacent slides are preloaded for smooth navigation
- **URL Anchors**: Support for direct slide linking via hash fragments
- **Fullscreen**: Automatic fullscreen mode entry

## File Organization
- **Root level**: Contains the presentation player (`index.html`), configuration (`slides.js`), and documentation
- **slides/ directory**: Contains all slide HTML files with semantic filenames (e.g., `goal-setting-part1.html`)
- **slides/images/ directory**: Contains all presentation images and assets
- **tools/ directory**: Contains all export tools and utilities with dedicated README
- **exported-slides/ directory**: Auto-generated export output directory (excluded from version control)
- Clean separation between presentation system, content files, and tools
- All slide content is easily discoverable within the `slides/` directory

## Universal Usage Guide

### Creating a New Presentation

To create a new presentation using this framework:

1. **Replace slide files**: Put your own HTML slides in the `slides/` directory
2. **Add images**: Place images in `slides/images/` directory  
3. **Configure presentation**: Update `slides.js` with your presentation configuration

### Configuration Options

The `slides.js` file supports a comprehensive configuration structure:

```javascript
window.presentationConfig = {
  // Presentation metadata
  meta: {
    title: "Your Presentation Title", // Sets browser tab title
    language: "en" // Sets HTML document language (en, zh-CN, fr, etc.)
  },
  
  // Slide sequence
  slides: [
    "slides/your-slide-1.html",
    "slides/your-slide-2.html",
    // ... more slides
  ]
};
```

### Backward Compatibility

The framework maintains backward compatibility with the simple array format:

```javascript
window.slidesConfig = [
  "slides/slide1.html",
  "slides/slide2.html"
];
```

### Default Configuration

The framework includes sensible defaults, so minimal configuration is required:
- **Title**: "Presentation Player"
- **Language**: English ("en")

### Quick Start for New Presentations

1. Create a new directory with `index.html` (copy from this project)
2. Create `slides/` directory with your HTML slide files
3. Create `slides.js` with your slide list and optional customizations
4. Open `index.html` in a browser

Your slides should be self-contained HTML files with embedded CSS, sized for 1280x720 viewport.

### Template Files

- **tools/slide-template.html**: Basic slide template with responsive design and styling

### Framework Features

- ✅ **Fully configurable**: Meta data configuration
- ✅ **Responsive scaling**: Automatic scaling to fit any screen size  
- ✅ **Keyboard navigation**: Arrow keys and spacebar for slide control
- ✅ **Mode switching**: Toggle between presentation and interaction modes
- ✅ **Preloading**: Smart adjacent slide preloading for smooth navigation
- ✅ **URL anchors**: Direct slide linking support
- ✅ **Backward compatible**: Works with existing simple configurations