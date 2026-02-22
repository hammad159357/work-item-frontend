import React from 'react';
import { Layout, Button, Space, Typography, Avatar } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';

const { Header } = Layout;
const { Title, Text } = Typography;

export default function DashboardHeader({ user, logout }) {
    return (
        <Header style={{
            background: '#fff',
            padding: '0 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            marginBottom: '24px'
        }}>
            <div>
                <Title level={3} style={{ margin: 0 }}>Work Items</Title>
                <Text type="secondary">Manage and track your tasks</Text>
            </div>
            <Space size="large">
                <Space>
                    <Avatar icon={<UserOutlined />} />
                    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                        <Text strong>{user?.firstName}</Text>
                        <Text type="secondary" style={{ fontSize: '12px' }}>{user?.role}</Text>
                    </div>
                </Space>
                <Button
                    type="primary"
                    danger
                    icon={<LogoutOutlined />}
                    onClick={logout}
                >
                    Logout
                </Button>
            </Space>
        </Header>
    );
}
