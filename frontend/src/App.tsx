import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { useAuthStore } from './stores/authStore';
import { useThemeStore } from './stores/themeStore';
import Login from './pages/Login';
import './styles/theme.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// 主页面组件（后续完善）
const GameHome = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { currentTheme, setTheme } = useThemeStore();

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>🍅 数学小达人</h1>
      <h2>欢迎，{user?.username}！</h2>
      <p>年级：{user?.gradeLevel}</p>
      
      <div style={{ marginTop: 20 }}>
        <h3>选择主题</h3>
        <button onClick={() => setTheme('sunny')}>☀️ 阳光成长</button>
        <button onClick={() => setTheme('forest')}>🌲 森林探险</button>
        <button onClick={() => setTheme('space')}>🌟 星空探索</button>
      </div>

      <p style={{ marginTop: 20 }}>当前主题：{currentTheme}</p>
      
      <button onClick={() => { logout(); window.location.href = '/login'; }}>
        退出登录
      </button>
    </div>
  );
};

// 受保护的路由
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#FF9F43',
          borderRadius: 12,
        },
      }}
    >
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <GameHome />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </ConfigProvider>
  );
}

export default App;
