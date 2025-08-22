#!/usr/bin/env python3
"""
将PNG截图合并为PDF文件
"""

import os
import glob
from PIL import Image

def create_pdf_from_images():
    """从PNG截图创建PDF文档"""
    
    # 获取所有PNG文件
    images_dir = os.path.join("..", "exported-slides") if os.path.basename(os.getcwd()) == "tools" else "exported-slides"
    if not os.path.exists(images_dir):
        print(f"错误: {images_dir} 目录不存在")
        print("请先运行: pnpm run export-images")
        return False
    
    # 按文件名排序获取所有PNG文件
    png_files = sorted(glob.glob(f"{images_dir}/slide-*.png"))
    
    if not png_files:
        print("错误: 没有找到PNG文件")
        print("请确保已生成PNG截图")
        return False
    
    print(f"找到 {len(png_files)} 个PNG文件")
    
    # 打开所有图片
    images = []
    for i, png_file in enumerate(png_files, 1):
        print(f"处理 {i}/{len(png_files)}: {os.path.basename(png_file)}")
        
        try:
            # 打开图片并转换为RGB模式（PDF需要）
            img = Image.open(png_file)
            if img.mode != 'RGB':
                img = img.convert('RGB')
            images.append(img)
            
        except Exception as e:
            print(f"警告: 处理图片 {png_file} 时出错: {e}")
            continue
    
    if not images:
        print("错误: 没有有效的图片可以转换")
        return False
    
    # 创建PDF文档
    output_file = os.path.join("..", "完整演示文稿.pdf") if os.path.basename(os.getcwd()) == "tools" else "完整演示文稿.pdf"
    
    try:
        # 第一张图片作为主文档，其余图片append
        first_image = images[0]
        remaining_images = images[1:] if len(images) > 1 else []
        
        first_image.save(
            output_file, 
            "PDF", 
            resolution=144.0,  # 高分辨率
            save_all=True, 
            append_images=remaining_images
        )
        
        print(f"\n✓ PDF文件创建成功: {output_file}")
        print(f"页数: {len(images)}")
        
        # 显示文件大小
        file_size = os.path.getsize(output_file) / (1024 * 1024)  # MB
        print(f"文件大小: {file_size:.1f} MB")
        
        return True
        
    except Exception as e:
        print(f"错误: 创建PDF时出错: {e}")
        return False
    
    finally:
        # 关闭所有图片
        for img in images:
            img.close()

def install_requirements():
    """检查并安装必要的Python包"""
    try:
        from PIL import Image
        return True
    except ImportError:
        print("缺少Pillow包，正在安装...")
        import subprocess
        import sys
        
        try:
            subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
            print("Pillow安装完成，请重新运行脚本")
            return False
        except subprocess.CalledProcessError:
            print("无法安装Pillow，请手动安装: pip install Pillow")
            return False

if __name__ == "__main__":
    if install_requirements():
        create_pdf_from_images()