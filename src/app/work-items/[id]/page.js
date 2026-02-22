'use client';

import React, { useEffect, useState, use } from 'react';
import { Layout, Card, Descriptions, Alert, Modal, Input, Typography, Divider, Space, Select, Button } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useAuth } from '../../../context/AuthContext';
import { getRequest, patchRequest } from '../../../utils/api';
import { useRouter } from 'next/navigation';
import { roles, validTransitions } from '../../../utils/constants';
import { notifySuccess, notifyError } from '../../../utils/functions';

import ItemHeader from '../../../components/workItemDetail/ItemHeader';
import ActionButtons from '../../../components/workItemDetail/ActionButtons';
import HistoryLog from '../../../components/workItemDetail/HistoryLog';
import LoadingState from '../../../components/shared/LoadingState';
import ErrorMessage from '../../../components/shared/ErrorMessage';

const { Content } = Layout;
const { Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export default function WorkItemDetailPage({ params: paramsPromise }) {
    const params = use(paramsPromise);
    const { user, loading: authLoading } = useAuth();
    const [item, setItem] = useState(null);
    const [history, setHistory] = useState([]);
    const [users, setUsers] = useState([]);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [assignLoading, setAssignLoading] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionLoading, setActionLoading] = useState(false);
    const [showModal, setShowModal] = useState(null); // 'block' or 'rework'
    const [reason, setReason] = useState('');
    const router = useRouter();

    const itemId = params.id;

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        if (user && itemId) {
            fetchItemDetails();
            fetchItemHistory();
            fetchUsersInfo();
        }
    }, [user, itemId]);

    const fetchUsersInfo = async () => {
        try {
            const response = await getRequest('/users');
            if (response.status) {
                setUsers(response.data?.users || response.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch users:', err);
        }
    };

    const fetchItemDetails = async () => {
        try {
            setLoading(true);
            const response = await getRequest(`/work-items/${itemId}`);
            if (response.status) {
                const data = response.data;
                data.availableTransitions = validTransitions[data.state] || [];
                setItem(data);
            } else {
                const msg = response.message || 'Failed to fetch item details';
                setError(msg);
                notifyError(msg);
            }
        } catch (err) {
            setError('An error occurred while fetching item details');
            notifyError('Connection error while fetching item details');
        } finally {
            setLoading(false);
        }
    };

    const fetchItemHistory = async () => {
        try {
            const response = await getRequest(`/work-items/${itemId}/history`);
            if (response.status) {
                setHistory(response.data.history);
            }
        } catch (err) {
            console.error('Failed to fetch history:', err);
        }
    };

    const handleTransition = async (newState) => {
        try {
            setActionLoading(true);
            const response = await patchRequest(`/work-items/${itemId}/transition`, {
                state: newState,
                version: item.version
            });
            if (response.status) {
                const data = response.data;
                data.availableTransitions = validTransitions[data.state] || [];
                setItem(data);
                fetchItemHistory();
                notifySuccess(`Transitioned to ${newState.replace(/_/g, ' ')}`);
            } else {
                notifyError(response.message || 'Transition failed');
            }
        } catch (err) {
            notifyError(err?.message || 'An error occurred during transition');
        } finally {
            setActionLoading(false);
        }
    };

    const handleActionWithReason = async () => {
        if (!reason.trim()) return notifyError('Reason is required');

        try {
            setActionLoading(true);
            const endpoint = showModal === 'block' ? `/work-items/${itemId}/block` : `/work-items/${itemId}/rework`;
            const payload = { reason, version: item.version };

            const response = await patchRequest(endpoint, payload);
            if (response.status) {
                const data = response.data;
                data.availableTransitions = validTransitions[data.state] || [];
                setItem(data);
                fetchItemHistory();
                notifySuccess(showModal === 'block' ? 'Item blocked successfully' : 'Rework requested successfully');
                setShowModal(null);
                setReason('');
            } else {
                notifyError(response.message || 'Action failed');
            }
        } catch (err) {
            notifyError(err?.message || 'An error occurred');
        } finally {
            setActionLoading(false);
        }
    };

    const handleUnblock = async () => {
        try {
            setActionLoading(true);
            const response = await patchRequest(`/work-items/${itemId}/unblock`, { version: item.version });
            if (response.status) {
                const data = response.data;
                data.availableTransitions = validTransitions[data.state] || [];
                setItem(data);
                fetchItemHistory();
                notifySuccess('Item unblocked successfully');
            } else {
                notifyError(response.message || 'Unblock failed');
            }
        } catch (err) {
            notifyError(err?.message || 'An error occurred');
        } finally {
            setActionLoading(false);
        }
    };

    const handleAssign = async () => {
        if (!selectedUser) {
            notifyError('Please select a user');
            return;
        }
        try {
            setAssignLoading(true);
            const response = await patchRequest(`/work-items/${itemId}/assign`, {
                assignedTo: selectedUser,
                version: item.version
            });
            if (response.status) {
                setItem(response.data);
                fetchItemHistory();
                notifySuccess('Item reassigned successfully');
                setIsAssignModalOpen(false);
            } else {
                notifyError(response.message || 'Assignment failed');
            }
        } catch (err) {
            notifyError(err?.message || 'An error occurred during assignment');
        } finally {
            setAssignLoading(false);
        }
    };
    const canAssign = user?.role === roles.ADMIN || user?.role === roles.MANAGER;

    if (authLoading || (!user && !error)) return <LoadingState />;
    if (error) return <Layout style={{ padding: '24px' }}><ErrorMessage message={error} /></Layout>;
    if (!item) return null;

    return (
        <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
            <Content style={{ padding: '24px' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <ItemHeader item={item} />

                    <Card bordered={false} style={{ marginBottom: '24px' }}>
                        {item.isBlocked && (
                            <Alert
                                message="Work Item Blocked"
                                description={
                                    <Space direction="vertical">
                                        <Text><strong>Reason:</strong> {item.blockReason}</Text>
                                        <Text italic>No transitions are allowed while the item is blocked.</Text>
                                    </Space>
                                }
                                type="error"
                                showIcon
                                style={{ marginBottom: '24px' }}
                            />
                        )}

                        <Descriptions title="Item Metadata" bordered column={2}>
                            <Descriptions.Item label="Assigned To">
                                <Space>
                                    {item.assignedTo?.firstName ? `${item.assignedTo.firstName} ${item.assignedTo.lastName || ''}` : <Text type="secondary">Unassigned</Text>}
                                    {canAssign && (
                                        <Button
                                            size="small"
                                            icon={<UserOutlined />}
                                            onClick={() => {
                                                setSelectedUser(item.assignedTo?._id || item.assignedTo?.id);
                                                setIsAssignModalOpen(true);
                                            }}
                                        >
                                            Reassign
                                        </Button>
                                    )}
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Created By">{item.createdBy?.firstName}</Descriptions.Item>
                            <Descriptions.Item label="Created At">{new Date(item.createdAt).toLocaleString()}</Descriptions.Item>
                            <Descriptions.Item label="Last Updated">{new Date(item.updatedAt).toLocaleString()}</Descriptions.Item>
                        </Descriptions>

                        <Divider orientation="left">Description</Divider>
                        <Paragraph style={{ padding: '0 12px' }}>
                            {item.description || <Text type="secondary">No description provides.</Text>}
                        </Paragraph>

                        <ActionButtons
                            item={item}
                            user={user}
                            actionLoading={actionLoading}
                            handleTransition={handleTransition}
                            setShowModal={setShowModal}
                            handleUnblock={handleUnblock}
                        />
                    </Card>

                    <HistoryLog history={history} />

                    <Modal
                        title={showModal === 'block' ? 'Block Work Item' : 'Request Rework'}
                        open={!!showModal}
                        onOk={handleActionWithReason}
                        onCancel={() => {
                            setShowModal(null);
                            setReason('');
                        }}
                        confirmLoading={actionLoading}
                        okText="Submit"
                        okButtonProps={{ danger: showModal === 'block' }}
                    >
                        <div style={{ marginTop: '16px' }}>
                            <Text strong>Reason for {showModal}:</Text>
                            <TextArea
                                rows={4}
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder={`Enter the reason for ${showModal}ing this item...`}
                                style={{ marginTop: '8px' }}
                            />
                        </div>
                    </Modal>

                    <Modal
                        title="Reassign Work Item"
                        open={isAssignModalOpen}
                        onOk={handleAssign}
                        onCancel={() => setIsAssignModalOpen(false)}
                        confirmLoading={assignLoading}
                        okText="Assign"
                    >
                        <div style={{ marginTop: '20px' }}>
                            <Text strong>Select User:</Text>
                            <Select
                                style={{ width: '100%', marginTop: '10px' }}
                                placeholder="Select a user"
                                value={selectedUser}
                                onChange={value => setSelectedUser(value)}
                            >
                                {users.map(u => (
                                    <Option key={u._id || u.id} value={u._id || u.id}>{u.firstName} {u.lastName} ({u.role})</Option>
                                ))}
                            </Select>
                        </div>
                    </Modal>
                </div>
            </Content>
        </Layout>
    );
}
