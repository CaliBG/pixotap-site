# PixoTap 产品介绍站

展示 PixoTap 的工作断点、项目工作台、灵动岛和桌面伙伴。界面使用演示数据，安装入口指向 PixoTap 的正式下载页。

## 本地开发

```sh
npm ci
npm run dev
```

打开 Vite 输出的地址，页面路径为 `/pixotap-site/`。用 `npm run build` 检查类型并生成 `dist/`。

## 部署

GitHub Pages 的发布来源为 GitHub Actions。推送到 `main` 后，部署工作流构建并发布 `dist/`。
