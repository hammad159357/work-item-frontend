'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, Form, Input, Button, Typography, Layout, Select, Space } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, UserAddOutlined } from '@ant-design/icons';
import { notifySuccess, notifyError } from '../../utils/functions';
import { roles } from '../../utils/constants';
import Link from 'next/link';

const { Title, Text } = Typography;
const { Content } = Layout;
const { Option } = Select;

export default function RegisterPage() {
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();

    const onFinish = async (values) => {
        setLoading(true);
        const result = await register(values);
        if (result.success) {
            notifySuccess('Account created successfully!');
        } else {
            notifyError(result?.message || 'Registration failed');
        }
        setLoading(false);
    };

    return (
        <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
            <Content style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px 0' }}>
                <Card style={{ width: 450, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', borderRadius: '12px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <Title level={2} style={{ marginBottom: '8px' }}>Create Account</Title>
                        <Text type="secondary">Join the Work Item Manager community</Text>
                    </div>

                    <Form
                        name="register_form"
                        layout="vertical"
                        size="large"
                        onFinish={onFinish}
                        requiredMark={false}
                    >
                        <Form.Item
                            name="firstName"
                            rules={[{ required: true, message: 'Please input your first name!' }]}
                        >
                            <Input prefix={<UserOutlined />} placeholder="First Name" />
                        </Form.Item>
                        <Form.Item
                            name="lastName"
                            rules={[{ required: true, message: 'Please input your last name!' }]}
                        >
                            <Input prefix={<UserOutlined />} placeholder="Last Name" />
                        </Form.Item>
                        <Form.Item
                            name="email"
                            rules={[
                                { required: true, message: 'Please input your email!' },
                                { type: 'email', message: 'Please enter a valid email!' }
                            ]}
                        >
                            <Input prefix={<MailOutlined />} placeholder="Email Address" />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[
                                { required: true, message: 'Please input your password!' },
                                { min: 6, message: 'Password must be at least 6 characters!' }
                            ]}
                        >
                            <Input.Password prefix={<LockOutlined />} placeholder="Password" />
                        </Form.Item>

                        <Form.Item
                            name="role"
                            initialValue={roles.CONTRIBUTOR}
                            rules={[{ required: true, message: 'Please select a role!' }]}
                        >
                            <Select placeholder="Select your role">
                                <Option value={roles.MANAGER}>Manager</Option>
                                <Option value={roles.CONTRIBUTOR}>Contributor</Option>
                                <Option value={roles.REVIEWER}>Reviewer</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                loading={loading}
                                icon={<UserAddOutlined />}
                            >
                                Register
                            </Button>
                        </Form.Item>
                    </Form>

                    <div style={{ textAlign: 'center', marginTop: '16px' }}>
                        <Text type="secondary">Already have an account? </Text>
                        <Link href="/login">Sign In</Link>
                    </div>
                </Card>
            </Content>
        </Layout>
    );
}
