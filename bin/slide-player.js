#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const express = require('express');
const open = require('open');
const { spawn } = require('child_process');

function showHelp() {
  console.log(`
Usage: slide-player [command] [options]

Commands:
  init              Initialize a new presentation project in current directory
  serve             Start development server for presentation (default)
  export-images     Export slides as PNG images
  export-pdf        Export slides as PDF (requires setup)
  export-pptx       Export slides as PowerPoint file (requires setup)
  --skip-images     Skip image generation when exporting PDF/PPTX (use existing images)
  setup             Install dependencies for export functionality
  --port, -p        Port number for development server (default: 3000)
  --help, -h        Show this help message

Examples:
  slide-player init                 # Initialize new presentation project
  slide-player serve               # Start development server on port 3000
  slide-player serve -p 8080       # Start development server on port 8080
  slide-player export-images       # Export slides as PNG images
  slide-player export-pdf          # Export slides as PDF
  slide-player export-pdf --skip-images  # Export PDF using existing images
  slide-player export-pptx         # Export slides as PowerPoint
  slide-player export-pptx --skip-images # Export PPTX using existing images
  slide-player setup               # Install export dependencies
  slide-player                     # Same as 'serve' (default command)
`);
}

function initProject() {
  const currentDir = process.cwd();
  
  // Check if slides.js already exists
  if (fs.existsSync(path.join(currentDir, 'slides.js'))) {
    console.log('slides.js already exists. Skipping initialization.');
    return;
  }
  
  // Create slides directory
  const slidesDir = path.join(currentDir, 'slides');
  if (!fs.existsSync(slidesDir)) {
    fs.mkdirSync(slidesDir, { recursive: true });
  }
  
  // Create slides/images directory
  const imagesDir = path.join(slidesDir, 'images');
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
  }
  
  // Copy template files
  const templateDir = path.join(__dirname, '..', 'templates');
  
  // Copy index.html
  const indexTemplate = path.join(templateDir, 'index.html');
  const indexDest = path.join(currentDir, 'index.html');
  if (fs.existsSync(indexTemplate)) {
    fs.copyFileSync(indexTemplate, indexDest);
  }
  
  // Copy slides.js template
  const slidesTemplate = path.join(templateDir, 'slides.js');
  const slidesDest = path.join(currentDir, 'slides.js');
  if (fs.existsSync(slidesTemplate)) {
    fs.copyFileSync(slidesTemplate, slidesDest);
  }
  
  // Copy sample slides
  const sampleSlides = ['welcome.html', 'getting-started.html'];
  sampleSlides.forEach(slide => {
    const srcPath = path.join(templateDir, 'slides', slide);
    const destPath = path.join(slidesDir, slide);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
    }
  });
  
  console.log('✅ Presentation project initialized successfully!');
  console.log('\nNext steps:');
  console.log('1. Add your slide HTML files to the slides/ directory');
  console.log('2. Update slides.js with your slide configuration');
  console.log('3. Run "slide-player serve" to start development server');
}

function startServer(port = 3000) {
  const currentDir = process.cwd();
  
  // Check if slides.js exists
  if (!fs.existsSync(path.join(currentDir, 'slides.js'))) {
    console.log('❌ slides.js not found in current directory.');
    console.log('Run "slide-player init" to initialize a new presentation project.');
    process.exit(1);
  }
  
  const app = express();
  
  // Serve static files from current directory
  app.use(express.static(currentDir));
  
  app.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log(`🎬 Presentation server started at ${url}`);
    console.log('Press Ctrl+C to stop the server');
    
    // Open browser automatically
    open(url).catch(() => {
      console.log('Could not open browser automatically. Please visit the URL above.');
    });
  });
}

function runExportImages() {
  const currentDir = process.cwd();
  
  if (!fs.existsSync(path.join(currentDir, 'slides.js'))) {
    console.log('❌ slides.js not found in current directory.');
    console.log('Run "slide-player init" to initialize a new presentation project.');
    process.exit(1);
  }
  
  const toolsDir = path.join(__dirname, '..', 'lib', 'tools');
  const exportScript = path.join(toolsDir, 'export-images-only.js');
  
  console.log('🖼️  Exporting slides as images...');
  
  const child = spawn('node', [exportScript], {
    cwd: currentDir,
    stdio: 'inherit'
  });
  
  child.on('close', (code) => {
    if (code === 0) {
      console.log('✅ Images exported successfully!');
    } else {
      console.log('❌ Export failed');
      process.exit(1);
    }
  });
}

function runExportPdf(skipImages = false) {
  const currentDir = process.cwd();
  
  if (!fs.existsSync(path.join(currentDir, 'slides.js'))) {
    console.log('❌ slides.js not found in current directory.');
    console.log('Run "slide-player init" to initialize a new presentation project.');
    process.exit(1);
  }
  
  const toolsDir = path.join(__dirname, '..', 'lib', 'tools');
  const exportImagesScript = path.join(toolsDir, 'export-images-only.js');
  const exportPdfScript = path.join(toolsDir, 'export-to-pdf.py');
  
  console.log('📄 Exporting slides as PDF...');
  
  if (skipImages) {
    console.log('⏭️  Skipping image generation, using existing images...');
    console.log('Converting to PDF...');
    
    const pdfChild = spawn('python3', [exportPdfScript, '--skip-check'], {
      cwd: currentDir,
      stdio: 'inherit'
    });
    
    pdfChild.on('close', (pdfCode) => {
      if (pdfCode === 0) {
        console.log('✅ PDF exported successfully!');
      } else {
        console.log('❌ PDF export failed. Make sure Python dependencies are installed.');
        console.log('Run "slide-player setup" to install dependencies.');
        process.exit(1);
      }
    });
  } else {
    console.log('Step 1/2: Generating images...');
    
    const imagesChild = spawn('node', [exportImagesScript], {
      cwd: currentDir,
      stdio: 'inherit'
    });
    
    imagesChild.on('close', (imagesCode) => {
      if (imagesCode === 0) {
        console.log('Step 2/2: Converting to PDF...');
        
        const pdfChild = spawn('python3', [exportPdfScript], {
          cwd: currentDir,
          stdio: 'inherit'
        });
        
        pdfChild.on('close', (pdfCode) => {
          if (pdfCode === 0) {
            console.log('✅ PDF exported successfully!');
          } else {
            console.log('❌ PDF export failed. Make sure Python dependencies are installed.');
            console.log('Run "slide-player setup" to install dependencies.');
            process.exit(1);
          }
        });
      } else {
        console.log('❌ Image export failed');
        process.exit(1);
      }
    });
  }
}

function runExportPptx(skipImages = false) {
  const currentDir = process.cwd();
  
  if (!fs.existsSync(path.join(currentDir, 'slides.js'))) {
    console.log('❌ slides.js not found in current directory.');
    console.log('Run "slide-player init" to initialize a new presentation project.');
    process.exit(1);
  }
  
  const toolsDir = path.join(__dirname, '..', 'lib', 'tools');
  const exportImagesScript = path.join(toolsDir, 'export-images-only.js');
  const exportPptxScript = path.join(toolsDir, 'export-to-pptx.py');
  
  console.log('📊 Exporting slides as PowerPoint...');
  
  if (skipImages) {
    console.log('⏭️  Skipping image generation, using existing images...');
    console.log('Converting to PowerPoint...');
    
    const pptxChild = spawn('python3', [exportPptxScript, '--skip-check'], {
      cwd: currentDir,
      stdio: 'inherit'
    });
    
    pptxChild.on('close', (pptxCode) => {
      if (pptxCode === 0) {
        console.log('✅ PowerPoint exported successfully!');
      } else {
        console.log('❌ PowerPoint export failed. Make sure Python dependencies are installed.');
        console.log('Run "slide-player setup" to install dependencies.');
        process.exit(1);
      }
    });
  } else {
    console.log('Step 1/2: Generating images...');
    
    const imagesChild = spawn('node', [exportImagesScript], {
      cwd: currentDir,
      stdio: 'inherit'
    });
    
    imagesChild.on('close', (imagesCode) => {
      if (imagesCode === 0) {
        console.log('Step 2/2: Converting to PowerPoint...');
        
        const pptxChild = spawn('python3', [exportPptxScript], {
          cwd: currentDir,
          stdio: 'inherit'
        });
        
        pptxChild.on('close', (pptxCode) => {
          if (pptxCode === 0) {
            console.log('✅ PowerPoint exported successfully!');
          } else {
            console.log('❌ PowerPoint export failed. Make sure Python dependencies are installed.');
            console.log('Run "slide-player setup" to install dependencies.');
            process.exit(1);
          }
        });
      } else {
        console.log('❌ Image export failed');
        process.exit(1);
      }
    });
  }
}

function runSetup() {
  console.log('🔧 Setting up export dependencies...');
  
  const setupCommands = [
    ['npx', ['playwright', 'install', 'webkit']],
    ['pip3', ['install', 'Pillow', 'python-pptx']]
  ];
  
  function runNextCommand(index = 0) {
    if (index >= setupCommands.length) {
      console.log('✅ Setup completed successfully!');
      console.log('You can now use export commands:');
      console.log('  slide-player export-images');
      console.log('  slide-player export-pdf');
      console.log('  slide-player export-pptx');
      return;
    }
    
    const [command, args] = setupCommands[index];
    console.log(`Running: ${command} ${args.join(' ')}`);
    
    const child = spawn(command, args, {
      stdio: 'inherit'
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        runNextCommand(index + 1);
      } else {
        console.log(`❌ Setup failed at: ${command} ${args.join(' ')}`);
        process.exit(1);
      }
    });
  }
  
  runNextCommand();
}

// Parse command line arguments
const args = process.argv.slice(2);
const command = args[0] || 'serve';

if (command === '--help' || command === '-h') {
  showHelp();
  process.exit(0);
}

if (command === 'init') {
  initProject();
} else if (command === 'serve' || !args.length) {
  let port = 3000;
  
  // Parse port option
  const portIndex = args.findIndex(arg => arg === '--port' || arg === '-p');
  if (portIndex !== -1 && args[portIndex + 1]) {
    port = parseInt(args[portIndex + 1], 10);
    if (isNaN(port)) {
      console.log('❌ Invalid port number');
      process.exit(1);
    }
  }
  
  startServer(port);
} else if (command === 'export-images') {
  runExportImages();
} else if (command === 'export-pdf') {
  const skipImages = args.includes('--skip-images');
  runExportPdf(skipImages);
} else if (command === 'export-pptx') {
  const skipImages = args.includes('--skip-images');
  runExportPptx(skipImages);
} else if (command === 'setup') {
  runSetup();
} else {
  console.log(`❌ Unknown command: ${command}`);
  showHelp();
  process.exit(1);
}