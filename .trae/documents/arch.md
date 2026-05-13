## 1. Architecture Design
采用纯前端架构，使用React作为前端框架，通过浏览器API直接处理EPUB文件，无需后端服务。

```mermaid
graph TD
  A[浏览器] --> B[React应用]
  B --> C[EPUB解析库]
  B --> D[状态管理 Zustand]
  B --> E[UI组件]
  C --> F[文件读取]
  F --> G[内容渲染]
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + tailwindcss@3 + vite
- **Initialization Tool**: vite-init
- **Backend**: None
- **Database**: LocalStorage (书签和设置)
- **EPUB解析**: epub.js

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 主阅读器界面 |

## 4. API Definitions
不需要后端API，纯前端应用。

## 5. Server Architecture Diagram
不适用（无后端）。

## 6. Data Model

### 6.1 Data Model Definition
使用LocalStorage存储用户设置和书签数据。

```mermaid
erDiagram
  SETTINGS {
    string theme
    number fontSize
    string fontFamily
    number lineHeight
  }
  BOOKMARKS {
    string id
    string bookTitle
    string chapter
    number position
    string timestamp
  }
```

### 6.2 Data Definition Language
使用LocalStorage存储，无需数据库DDL。
