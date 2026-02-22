'use client';

import React, { useEffect, useState } from 'react';
import { Card, Input, Button, Space, Typography, Form, Modal, Select } from 'antd';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';
import { getRequest, postRequest } from '../../utils/api';
import { notifyError, notifySuccess } from '../../utils/functions';
import WorkItemList from '../dashboard/WorkItemList';
import LoadingState from '../shared/LoadingState';
import ErrorMessage from '../shared/ErrorMessage';
import { roles } from '@/utils/constants';

const { Title } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export default function WorkItemDashboard({ user }) {
    const [workItems, setWorkItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchText, setSearchText] = useState('');
    const [users, setUsers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [createLoading, setCreateLoading] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        if (user) {
            fetchWorkItems();
            fetchUsers();
        }
    }, [user]);

    const fetchUsers = async () => {
        try {
            const response = await getRequest('/users');
            if (response.status) {
                setUsers(response.data?.users || response.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch users:', err);
        }
    };

    const fetchWorkItems = async () => {
        try {
            setLoading(true);
            const response = await getRequest('/work-items');
            if (response.status) {
                const items = response.data?.data || response.data || [];
                setWorkItems(items);
            } else {
                const msg = response.message || 'Failed to fetch work items';
                setError(msg);
                notifyError(msg);
            }
        } catch (err) {
            const msg = 'An error occurred while fetching work items';
            setError(msg);
            notifyError(msg);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (values) => {
        try {
            setCreateLoading(true);
            const response = await postRequest('/work-items', values);
            if (response.status) {
                notifySuccess('Work item created successfully');
                setIsModalOpen(false);
                form.resetFields();
                fetchWorkItems();
            } else {
                notifyError(response.message || 'Failed to create work item');
            }
        } catch (err) {
            notifyError('An error occurred while creating work item');
        } finally {
            setCreateLoading(false);
        }
    };

    const filteredItems = workItems.filter(item =>
        item.title?.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <Card bordered={false} style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.03)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <Title level={4} style={{ margin: 0 }}>All Work Items</Title>
                        <Space>
                            <Input
                                placeholder="Search work items..."
                                prefix={<SearchOutlined />}
                                value={searchText}
                                onChange={e => setSearchText(e.target.value)}
                                style={{ width: 250 }}
                            />
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={() => setIsModalOpen(true)}
                            >
                                Create New
                            </Button>
                        </Space>
                    </div>

                    {loading ? (
                        <LoadingState />
                    ) : error ? (
                        <ErrorMessage message={error} />
                    ) : (
                        <WorkItemList workItems={filteredItems} />
                    )}
                </Card>
            </div>

            <Modal
                title="Create New Work Item"
                open={isModalOpen}
                onOk={() => form.submit()}
                onCancel={() => {
                    setIsModalOpen(false);
                    form.resetFields();
                }}
                confirmLoading={createLoading}
                okText="Create"
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreate}
                    style={{ marginTop: '20px' }}
                >
                    <Form.Item
                        name="title"
                        label="Title"
                        rules={[{ required: true, message: 'Please input the title!' }]}
                    >
                        <Input placeholder="Enter work item title" />
                    </Form.Item>
                    <Form.Item
                        name="description"
                        label="Description"
                        rules={[{ required: true, message: 'Please input the description!' }]}
                    >
                        <TextArea rows={4} placeholder="Enter work item description" />
                    </Form.Item>
                    {(user?.role === roles.MANAGER || user?.role === roles.ADMIN) && <Form.Item
                        name="assignedTo"
                        label="Assign To"
                        rules={[{ required: true, message: 'Please assign this item!' }]}
                    >
                        <Select placeholder="Select a user to assign">
                            {users.map(u => (
                                <Option key={u._id || u.id} value={u._id || u.id}>{u.firstName} {u.lastName} ({u.role})</Option>
                            ))}
                        </Select>
                    </Form.Item>}
                </Form>
            </Modal>
        </>
    );
}
