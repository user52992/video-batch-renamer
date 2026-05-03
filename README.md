# Video Batch Renamer

English | 中文

## English

### Overview

Video Batch Renamer is a pure frontend web app for batch renaming video files.
You can:

- select multiple local video files
- preview each video one by one
- type a new filename for each file
- download the renamed files directly in the browser

No backend upload or server-side file processing is required.

### Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- `shadcn/ui`

### Features

- Pure frontend workflow
- Sequential video preview and rename flow
- Automatic preservation of original file extensions
- Fullscreen rename mode with large video preview and filename input
- English / Chinese language switcher
- Basic SEO support
  - metadata
  - `robots.txt`
  - `sitemap.xml`
  - JSON-LD structured data

### Project Structure

```text
app/
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts

components/
  video-batch-renamer-workspace.tsx
  video-batch-renamer/
    workspace-header.tsx
    workflow-card.tsx
    upload-panel.tsx
    rename-panel.tsx
    rename-fullscreen-dialog.tsx
    review-panel.tsx
    use-video-batch-renamer-workspace.ts
    types.ts
  ui/
    ...

lib/
  video-batch-renamer.ts
  site.ts
  i18n/
    en.ts
    zh.ts
    index.ts
    types.ts
```

### Development

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Run lint:

```bash
pnpm lint
```

### SEO Note

For production, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This is used for canonical URLs, sitemap generation, robots metadata, and structured data.

### Notes

- Browser download behavior may vary by browser settings.
- Some browsers may ask the user to allow multiple downloads.
- This project is optimized for local video file renaming workflows where filenames can be decided by watching the video preview.

---

## 中文

### 项目简介

Video Batch Renamer 是一个纯前端的视频批量重命名工具。你可以：

- 选择多个本地视频文件
- 逐个预览视频
- 为每个文件输入新的文件名
- 直接在浏览器中下载重命名后的文件

整个流程不依赖后端上传，也不需要服务端处理文件。

### 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- `shadcn/ui`

### 功能特性

- 纯前端工作流
- 顺序式视频预览与重命名
- 自动保留原始文件扩展名
- 全屏重命名模式，提供更大的视频预览和输入区域
- 中英文语言切换
- 基础 SEO 支持
  - metadata
  - `robots.txt`
  - `sitemap.xml`
  - JSON-LD 结构化数据

### 项目结构

```text
app/
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts

components/
  video-batch-renamer-workspace.tsx
  video-batch-renamer/
    workspace-header.tsx
    workflow-card.tsx
    upload-panel.tsx
    rename-panel.tsx
    rename-fullscreen-dialog.tsx
    review-panel.tsx
    use-video-batch-renamer-workspace.ts
    types.ts
  ui/
    ...

lib/
  video-batch-renamer.ts
  site.ts
  i18n/
    en.ts
    zh.ts
    index.ts
    types.ts
```

### 开发方式

安装依赖：

```bash
pnpm install
```

启动开发环境：

```bash
pnpm dev
```

生产构建：

```bash
pnpm build
```

代码检查：

```bash
pnpm lint
```

### SEO 说明

在生产环境中建议设置：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

该变量会用于 canonical、sitemap、robots 以及结构化数据生成。

### 补充说明

- 浏览器对批量下载的处理方式可能不同。
- 某些浏览器会提示用户允许多文件下载。
- 本项目适合通过观看视频画面后快速决定文件名的重命名场景。
