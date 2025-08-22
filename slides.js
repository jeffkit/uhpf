// 通用PPT播放器配置文件
window.presentationConfig = {
  // 演示元数据
  meta: {
    title: "Presentation Player Starter",
    language: "en",
    author: "",
    description: "A universal HTML-based presentation framework"
  },
  
  // 幻灯片配置
  slides: [
    "slides/welcome.html",
    "slides/getting-started.html"
  ]
};

// 向后兼容：保留原始的slidesConfig数组格式
window.slidesConfig = window.presentationConfig.slides;