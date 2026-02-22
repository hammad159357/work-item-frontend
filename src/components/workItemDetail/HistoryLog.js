import React from 'react';
import { Table, Typography, Tag, Space, Card } from 'antd';
import { ArrowRightOutlined, HistoryOutlined } from '@ant-design/icons';
import { StatusBadge } from '../shared/Badge/Badge';

const { Title, Text } = Typography;

export default function HistoryLog({ history }) {
    const columns = [
        {
            title: 'Date & Time',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date) => new Date(date).toLocaleString(),
            sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
            defaultSortOrder: 'descend',
            width: '180px',
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            render: (action) => (
                <Tag color="geekblue" style={{ textTransform: 'capitalize' }}>
                    {action.toLowerCase().replace(/_/g, ' ')}
                </Tag>
            ),
        },
        {
            title: 'Transition',
            key: 'transition',
            render: (_, record) => (
                record.previousState && record.newState ? (
                    <Space size="small">
                        <StatusBadge state={record.previousState} />
                        <ArrowRightOutlined style={{ fontSize: '12px', color: '#bfbfbf' }} />
                        <StatusBadge state={record.newState} />
                    </Space>
                ) : <Text type="secondary">-</Text>
            ),
        },
        {
            title: 'User',
            dataIndex: ['changedBy', 'firstName'],
            key: 'userName',
            render: (name) => name || 'System',
        },
        {
            title: 'Reason',
            dataIndex: 'reason',
            key: 'reason',
            render: (reason) => (
                reason ? (
                    <Text italic type="secondary">"{reason}"</Text>
                ) : <Text type="secondary" style={{ fontStyle: 'italic' }}>No reason provided</Text>
            ),
        },
    ];

    return (
        <Card
            title={<Space><HistoryOutlined /><span>History Log</span></Space>}
            style={{ marginTop: '24px' }}
            variant="flat"
        >
            <Table
                columns={columns}
                dataSource={history.map((entry, idx) => ({ ...entry, key: idx }))}
                pagination={{ pageSize: 5 }}
                size="middle"
                locale={{ emptyText: 'No history entries found.' }}
            />
        </Card>
    );
}
