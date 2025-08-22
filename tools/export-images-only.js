const { webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

async function exportSlides() {
  // 读取slides配置
  const slidesConfigPath = path.join(__dirname, '..', 'slides.js');
  const slidesContent = fs.readFileSync(slidesConfigPath, 'utf8');
  
  // 提取slides数组（简单解析）
  const slidesMatch = slidesContent.match(/slides:\s*\[([\s\S]*?)\]/);
  if (!slidesMatch) throw new Error('无法解析slides配置');
  
  const slidesArray = slidesMatch[1]
    .split(',')
    .map(line => line.trim().replace(/['"]/g, ''))
    .filter(line => line && !line.startsWith('//'));

  console.log(`发现 ${slidesArray.length} 张幻灯片`);

  const browser = await webkit.launch();
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 2 // 2倍缩放提高清晰度
  });

  // 创建输出目录
  const outputDir = path.join(__dirname, '..', 'exported-slides');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  console.log('开始导出幻灯片截图...');
  
  for (let i = 0; i < slidesArray.length; i++) {
    const slideFile = slidesArray[i];
    const slidePath = path.join(__dirname, '..', slideFile);
    
    if (fs.existsSync(slidePath)) {
      console.log(`导出 ${i + 1}/${slidesArray.length}: ${slideFile}`);
      
      await page.goto(`file://${slidePath}`);
      await page.waitForLoadState('networkidle');
      
      // 智能等待策略：检测动画元素
      const hasAnimations = await page.evaluate(() => {
        // 检测CSS动画/过渡
        const animatedElements = document.querySelectorAll('*');
        for (let el of animatedElements) {
          const style = getComputedStyle(el);
          if (style.animationDuration !== '0s' && style.animationDuration !== '' ||
              style.transitionDuration !== '0s' && style.transitionDuration !== '') {
            return true;
          }
        }
        return false;
      });
      
      if (hasAnimations) {
        console.log(`  检测到动画，等待较长时间...`);
        await page.waitForTimeout(3000);
      } else {
        await page.waitForTimeout(1000);
      }
      
      // 等待所有图片加载完成
      await page.waitForFunction(() => {
        const images = Array.from(document.images);
        return images.length === 0 || images.every(img => img.complete);
      }, { timeout: 2000 }).catch(() => {
        // 图片加载超时，继续截图
      });
      
      // 确保页面稳定
      await page.waitForTimeout(300);
      
      // 导出为PNG截图
      const imagePath = path.join(outputDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
      await page.screenshot({
        path: imagePath,
        fullPage: false,
        clip: { x: 0, y: 0, width: 1280, height: 720 },
        animations: 'disabled' // 禁用动画确保稳定截图
      });
    } else {
      console.warn(`文件不存在: ${slideFile}`);
    }
  }

  await browser.close();
  console.log(`\n截图导出完成！文件保存在: ${outputDir}`);
  console.log('现在可以运行 Python 脚本生成 PPTX 文件');
}

exportSlides().catch(console.error);