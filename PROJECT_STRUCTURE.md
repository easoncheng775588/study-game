# 数学小达人 - 项目结构

## 📁 目录结构

```
math-game/
├── backend/                           # Spring Boot 后端
│   ├── pom.xml                        # Maven 配置
│   └── src/main/
│       ├── java/com/mathgame/
│       │   ├── MathGameApplication.java   # 启动类
│       │   ├── config/
│       │   │   └── SecurityConfig.java    # 安全配置（JWT + CORS）
│       │   ├── controller/
│       │   │   └── AuthController.java    # 认证控制器
│       │   ├── dto/
│       │   │   ├── ApiResponse.java       # 统一响应DTO
│       │   │   └── AuthRequest.java       # 认证请求DTO
│       │   ├── entity/
│       │   │   ├── User.java              # 用户实体
│       │   │   ├── Question.java          # 题目实体
│       │   │   └── GameSession.java       # 游戏会话实体
│       │   ├── repository/
│       │   │   ├── UserRepository.java
│       │   │   └── QuestionRepository.java
│       │   ├── security/
│       │   │   └── JwtTokenProvider.java
│       │   └── service/
│       │       └── AuthService.java
│       └── resources/
│           ├── application.yml            # 配置文件
│           └── schema.sql                 # 数据库表结构
│
├── frontend/                          # React 前端
│   └── src/
│       ├── App.tsx                     # 主应用（路由+主题）
│       ├── pages/
│       │   ├── Login.tsx               # 登录/注册页面
│       │   └── Login.css
│       ├── services/
│       │   ├── api.ts                  # Axios 客户端
│       │   └── authService.ts          # 认证服务
│       ├── stores/
│       │   ├── authStore.ts            # 认证状态
│       │   ├── gameStore.ts            # 游戏状态
│       │   └── themeStore.ts           # 主题切换
│       └── styles/
│           └── theme.css               # 三套儿童主题
│
└── openspec/                          # 规范文档
    ├── specs/
    │   ├── user/spec.md
    │   ├── question/spec.md
    │   ├── game/spec.md
    │   └── progress/spec.md
    └── changes/add-math-game/
        ├── proposal.md
        └── tasks.md
```

## 🚀 启动方式

### 后端（需要MySQL）
```bash
# 1. 创建数据库
mysql -u root -p -e "CREATE DATABASE math_game CHARACTER SET utf8mb4;"

# 2. 启动服务
cd backend
mvn spring-boot:run

# 服务端口: http://localhost:8080
```

### 前端
```bash
cd frontend
npm install
npm run dev

# 开发服务器: http://localhost:5173
```

## 📡 API端点

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/register` | 用户注册 |
| POST | `/api/auth/login` | 用户登录 |

## 🎨 主题切换

前端支持三套儿童友好配色：
- **阳光成长系**（默认）：温暖橙 + 奶油黄
- **森林探险系**：森林绿 + 薄荷白
- **星空探索系**：梦幻紫 + 淡紫白

## 📊 统计

- 总文件数：28
- 总代码行数：1692
- 前端文件：10
- 后端文件：14
- 配置文件：4
