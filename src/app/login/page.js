'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { Card, Form, Input, Button, Typography, Layout, Space } from 'antd';
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { notifySuccess, notifyError } from '../../utils/functions';
import Link from 'next/link';

const { Title, Text } = Typography;
const { Content } = Layout;

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const router = useRouter();

    const onFinish = async (values) => {
        setLoading(true);
        const { email, password } = values;

        const result = await login(email, password);
        if (result.success) {
            notifySuccess('Logged in successfully');
            router.push('/');
        } else {
            notifyError(result.message || 'Invalid credentials');
        }
        setLoading(false);
    };

    return (
        <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
            <Content style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', borderRadius: '12px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <Title level={2} style={{ marginBottom: '8px' }}>Work Item Manager</Title>
                        <Text type="secondary">Sign in to manage your tasks</Text>
                    </div>

                    <Form
                        name="login_form"
                        layout="vertical"
                        size="large"
                        onFinish={onFinish}
                        requiredMark={false}
                    >
                        <Form.Item
                            name="email"
                            rules={[
                                { required: true, message: 'Please input your email!' },
                                { type: 'email', message: 'Please enter a valid email!' }
                            ]}
                        >
                            <Input prefix={<UserOutlined />} placeholder="Email" />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password prefix={<LockOutlined />} placeholder="Password" />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                loading={loading}
                                icon={<LoginOutlined />}
                            >
                                Sign In
                            </Button>
                        </Form.Item>
                    </Form>

                    <div style={{ textAlign: 'center', marginTop: '16px' }}>
                        <Text type="secondary">Don't have an account? </Text>
                        <Link href="/register">Register now</Link>
                    </div>
                </Card>
            </Content>
        </Layout>
    );
}
