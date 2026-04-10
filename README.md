# 数学小达人 🎮

儿童数学学习Web应用 - 让数学变得有趣！

## 技术栈

### 前端
- React 18 + TypeScript
- Ant Design 5.x
- Vite
- Zustand（状态管理）
- Axios + React Query

### 后端
- Spring Boot 3.2
- MySQL 8.x
- JPA + Hibernate
- JWT认证
- Lombok

## 快速开始

### 前置要求
- Node.js 18+
- Java 17+
- MySQL 8.0+

### 1. 克隆仓库
\`\`\`bash
git clone https://github.com/easoncheng775588/study-game.git
cd study-game
\`\`\`

### 2. 创建数据库
\`\`\`bash
mysql -u root -p -e "CREATE DATABASE math_game CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
\`\`\`

### 3. 启动后端
\`\`\`bash
cd backend
mvn spring-boot:run
\`\`\`
后端服务: http://localhost:8080

### 4. 启动前端
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
前端服务: http://localhost:5173

## 项目结构

\`\`\`
study-game/
├── frontend/          # React前端
│   └── src/
│       ├── pages/     # 页面组件
│       ├── services/  # API服务
│       ├── stores/    # 状态管理
│       └── styles/    # 样式文件
│
└── backend/           # Spring Boot后端
    └── src/main/
        ├── java/com/mathgame/
        │   ├── controller/
        │   ├── service/
        │   ├── entity/
        │   └── repository/
        └── resources/
            └── application.yml
\`\`\`

## 功能特性

- ✅ 用户注册/登录（JWT认证）
- 🎨 三套儿童友好主题
- 📚 题库管理（加减乘除、应用题）
- 🎮 游戏化学习（RPG成长系统）
- 📊 学习进度追踪
- 🏆 成就系统
- 👨‍👩‍👧 家长绑定功能

## API端点

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/register | 用户注册 |
| POST | /api/auth/login | 用户登录 |

## 许可证

MIT
