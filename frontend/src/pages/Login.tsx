import React, { useState } from 'react';
import { Form, Input, Button, message, Card, Typography, Select } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import authService from '../services/authService';
import './Login.css';

const { Title, Text } = Typography;
const { Option } = Select;

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      if (isRegister) {
        const response = await authService.register({
          username: values.username,
          password: values.password,
          email: values.email,
          gradeLevel: values.gradeLevel,
        });
        login(response.user, response.token);
        message.success('注册成功！欢迎加入数学小达人！');
      } else {
        const response = await authService.login({
          username: values.username,
          password: values.password,
        });
        login(response.user, response.token);
        message.success('登录成功！');
      }
      navigate('/');
    } catch (error: any) {
      message.error(error.response?.data?.message || '操作失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-background" />
      <Card className="login-card" bordered={false}>
        <div className="login-header">
          <div className="logo">🍅</div>
          <Title level={2} style={{ color: 'var(--primary-color)', marginBottom: 8 }}>
            数学小达人
          </Title>
          <Text type="secondary">让孩子爱上数学</Text>
        </div>

        <Form
          name="auth-form"
          onFinish={onFinish}
          layout="vertical"
          requiredMark={false}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="用户名"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              size="large"
            />
          </Form.Item>

          {isRegister && (
            <>
              <Form.Item
                name="email"
                rules={[
                  { type: 'email', message: '请输入有效的邮箱地址' },
                ]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="家长邮箱（可选）"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="gradeLevel"
                rules={[{ required: true, message: '请选择年级' }]}
              >
                <Select placeholder="选择你的年级" size="large">
                  <Option value={0}>幼儿园大班</Option>
                  <Option value={1}>一年级</Option>
                  <Option value={2}>二年级</Option>
                  <Option value={3}>三年级</Option>
                  <Option value={4}>四年级</Option>
                  <Option value={5}>五年级</Option>
                  <Option value={6}>六年级</Option>
                </Select>
              </Form.Item>
            </>
          )}

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              className="game-button"
              style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}
            >
              {isRegister ? '注册' : '登录'}
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            <Button type="link" onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? '已有账号？立即登录' : '没有账号？立即注册'}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
