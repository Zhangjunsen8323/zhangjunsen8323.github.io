# 张俊森（Junsen Zhang）个人主页

纯静态零构建依赖的学术与工程个人主页，用于集中展示具身智能真机演示、论文投稿、代表工程工作与一页式简历 PDF。

## 目录结构

- [index.html](index.html)：页面结构入口
- [data/site-data.js](data/site-data.js)：中英双语个人简介、6 段真机演示、3 篇论文、4 项代表工作与教育经历
- [styles/main.css](styles/main.css)：极简学院风浅/暗双主题样式表
- [scripts/app.js](scripts/app.js)：交互渲染、双语/主题切换与视频弹窗
- `assets/Junsen_Zhang_Resume.pdf`：一页式求职简历 PDF
- `assets/demos/` & `assets/posters/`：Web 兼容 H.264 真机视频及 16:10 高清真机演示片段及首帧封面
- `assets/figures/`：论文架构图

## 本地预览

```bash
python3 -m http.server 8788 --bind 127.0.0.1
```

随后在浏览器打开 `http://127.0.0.1:8788`。
