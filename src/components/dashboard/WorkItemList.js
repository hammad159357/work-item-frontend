import React from 'react';
import { Table, Space, Typography } from 'antd';
import { useRouter } from 'next/navigation';
import { workItemStatus } from '../../utils/constants';
import { StatusBadge, BlockedBadge } from '../shared/Badge/Badge';

const { Text } = Typography;

export default function WorkItemList({ workItems }) {
    const router = useRouter();

    const columns = [
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            render: (text, record) => (
                <Space>
                    <Text strong>{text}</Text>
                    {record.isBlocked && <BlockedBadge />}
                </Space>
            ),
        },
        {
            title: 'Assigned To',
            dataIndex: 'assignedTo',
            key: 'assignedTo',
            render: (assignedTo) => assignedTo?.firstName || 'Unassigned',
        },
        {
            title: 'State',
            dataIndex: 'state',
            key: 'state',
            render: (state) => <StatusBadge state={state} />,
        },
        {
            title: 'Last Updated',
            dataIndex: 'updatedAt',
            key: 'updatedAt',
            render: (date) => new Date(date).toLocaleDateString(),
            sorter: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
        },
    ];

    return (
        <Table
            columns={columns}
            dataSource={workItems.map(item => ({ ...item, key: item.id || item._id }))}
            onRow={(record) => ({
                onClick: () => router.push(`/work-items/${record.id || record._id}`),
                style: { cursor: 'pointer' }
            })}
            pagination={{ pageSize: 10 }}
            locale={{ emptyText: 'No work items found.' }}
        />
    );
}
