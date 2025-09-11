#!/usr/bin/env python3
"""
将HTML幻灯片导出为PowerPoint (.pptx) 格式
需要先运行 export-to-pdf.js 生成PNG截图
"""

import os
import glob
import sys
import argparse
import re
from pptx import Presentation
from pptx.util import Inches
from PIL import Image

def check_slides_config():
    """检查slides.js配置并返回期望的幻灯片数量"""
    slides_config_path = os.path.join(os.getcwd(), 'slides.js')
    if not os.path.exists(slides_config_path):
        print("错误: 找不到 slides.js 配置文件")
        return None
    
    try:
        with open(slides_config_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # 简单解析slides数组
        slides_match = re.search(r'slides:\s*\[([\s\S]*?)\]', content)
        if not slides_match:
            print("错误: 无法解析 slides.js 中的 slides 配置")
            return None
        
        slides_array = slides_match.group(1)
        slides_list = [line.strip().replace('"', '').replace("'", '').replace(',', '') 
                      for line in slides_array.split('\n') 
                      if line.strip() and not line.strip().startswith('//')]
        slides_list = [s for s in slides_list if s]
        
        return len(slides_list)
    except Exception as e:
        print(f"错误: 读取 slides.js 时出错: {e}")
        return None

def check_images_completeness(skip_check=False):
    """检查图片是否完整，如果有缺失则生成缺失的图片"""
    if skip_check:
        print("⏭️  跳过图片完整性检查")
        return True
    
    expected_count = check_slides_config()
    if expected_count is None:
        return False
    
    images_dir = "exported-slides"
    if not os.path.exists(images_dir):
        print(f"❌ 图片目录 {images_dir} 不存在，需要先生成图片")
        return False
    
    # 检查现有图片
    existing_images = sorted(glob.glob(f"{images_dir}/slide-*.png"))
    existing_count = len(existing_images)
    
    print(f"📊 期望图片数量: {expected_count}")
    print(f"📊 现有图片数量: {existing_count}")
    
    if existing_count == expected_count:
        print("✅ 图片已完整，直接使用现有图片")
        return True
    elif existing_count > 0:
        print(f"⚠️  图片不完整，缺少 {expected_count - existing_count} 张图片")
        print("请先运行 'slide-player export-images' 生成完整的图片")
        return False
    else:
        print("❌ 没有找到任何图片，需要先生成图片")
        return False

def create_pptx_from_images(skip_check=False):
    """从PNG截图创建PowerPoint演示文稿"""
    
    # 检查图片完整性
    if not skip_check:
        if not check_images_completeness():
            print("❌ 图片检查失败，请先运行 'slide-player export-images' 生成完整的图片")
            return False
    
    # 创建演示文稿对象
    prs = Presentation()
    
    # 设置幻灯片尺寸 (16:9 比例，1280x720对应)
    prs.slide_width = Inches(13.333)  # 1280px -> 13.333 inches
    prs.slide_height = Inches(7.5)    # 720px -> 7.5 inches
    
    # 获取所有PNG文件
    images_dir = os.path.join("..", "exported-slides") if os.path.basename(os.getcwd()) == "tools" else "exported-slides"
    if not os.path.exists(images_dir):
        print(f"错误: {images_dir} 目录不存在")
        print("请先运行: slide-player export-images")
        return False
    
    # 按文件名排序获取所有PNG文件
    png_files = sorted(glob.glob(f"{images_dir}/slide-*.png"))
    
    if not png_files:
        print("错误: 没有找到PNG文件")
        print("请确保export-to-pdf.js脚本已生成PNG截图")
        return False
    
    print(f"找到 {len(png_files)} 个PNG文件")
    
    for i, png_file in enumerate(png_files, 1):
        print(f"处理 {i}/{len(png_files)}: {os.path.basename(png_file)}")
        
        # 添加空白幻灯片布局
        blank_slide_layout = prs.slide_layouts[6]  # 空白布局
        slide = prs.slides.add_slide(blank_slide_layout)
        
        # 添加图片到幻灯片
        try:
            # 检查图片并调整大小确保完美适配
            with Image.open(png_file) as img:
                img_width, img_height = img.size
                
            # 添加图片，填充整个幻灯片
            slide.shapes.add_picture(
                png_file, 
                left=0, 
                top=0, 
                width=prs.slide_width,
                height=prs.slide_height
            )
            
        except Exception as e:
            print(f"警告: 处理图片 {png_file} 时出错: {e}")
            continue
    
    # 保存演示文稿
    output_file = os.path.join("..", "完整演示文稿.pptx") if os.path.basename(os.getcwd()) == "tools" else "完整演示文稿.pptx"
    prs.save(output_file)
    
    print(f"\n✓ PowerPoint文件创建成功: {output_file}")
    print(f"幻灯片数量: {len(prs.slides)}")
    
    return True

def install_requirements():
    """检查并安装必要的Python包"""
    try:
        import pptx
        from PIL import Image
        return True
    except ImportError as e:
        print("缺少必要的Python包，正在安装...")
        import subprocess
        import sys
        
        packages = ["python-pptx", "Pillow"]
        for package in packages:
            try:
                subprocess.check_call([sys.executable, "-m", "pip", "install", package])
            except subprocess.CalledProcessError:
                print(f"无法安装 {package}，请手动安装:")
                print(f"pip install {package}")
                return False
        
        print("依赖安装完成，请重新运行脚本")
        return False

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description='将PNG截图创建为PowerPoint文件')
    parser.add_argument('--skip-check', action='store_true', 
                       help='跳过图片完整性检查，直接使用现有图片')
    
    args = parser.parse_args()
    
    if install_requirements():
        create_pptx_from_images(skip_check=args.skip_check)