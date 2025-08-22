#!/usr/bin/env python3
"""
将HTML幻灯片导出为PowerPoint (.pptx) 格式
需要先运行 export-to-pdf.js 生成PNG截图
"""

import os
import glob
from pptx import Presentation
from pptx.util import Inches
from PIL import Image

def create_pptx_from_images():
    """从PNG截图创建PowerPoint演示文稿"""
    
    # 创建演示文稿对象
    prs = Presentation()
    
    # 设置幻灯片尺寸 (16:9 比例，1280x720对应)
    prs.slide_width = Inches(13.333)  # 1280px -> 13.333 inches
    prs.slide_height = Inches(7.5)    # 720px -> 7.5 inches
    
    # 获取所有PNG文件
    images_dir = os.path.join("..", "exported-slides") if os.path.basename(os.getcwd()) == "tools" else "exported-slides"
    if not os.path.exists(images_dir):
        print(f"错误: {images_dir} 目录不存在")
        print("请先运行: npm run export")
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
    if install_requirements():
        create_pptx_from_images()