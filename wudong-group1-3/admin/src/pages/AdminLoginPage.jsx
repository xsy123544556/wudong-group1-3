import { Button, Card, Form, Input, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../api/product';
import { saveToken } from '../utils/auth';

export default function AdminLoginPage() {
  const navigate = useNavigate();

  async function handleFinish(values) {
    try {
      const res = await adminLogin(values);
      saveToken(res.data.token);
      message.success('登录成功');
      navigate('/products');
    } catch (error) {
      message.error(error.message || '登录失败');
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f4efe6' }}>
      <Card title="后台管理登录" style={{ width: 380 }}>
        <Form layout="vertical" onFinish={handleFinish} initialValues={{ username: 'admin', password: '123456' }}>
          <Form.Item name="username" label="账号" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="密码" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            登录
          </Button>
        </Form>
      </Card>
    </div>
  );
}
