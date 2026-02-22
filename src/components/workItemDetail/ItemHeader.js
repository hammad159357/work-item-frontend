import React from 'react';
import { Space, Typography, Breadcrumb } from 'antd';
import { StatusBadge, BlockedBadge } from '../shared/Badge/Badge';
import Link from 'next/link';

const { Title, Text } = Typography;

export default function ItemHeader({ item }) {
    return (
        <div style={{ marginBottom: '24px' }}>
            <Breadcrumb style={{ marginBottom: '16px' }}>
                <Breadcrumb.Item>
                    <Link href="/">Dashboard</Link>
                </Breadcrumb.Item>
                <Breadcrumb.Item>Work Item Details</Breadcrumb.Item>
            </Breadcrumb>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}>{item.title}</Title>
                    <Space style={{ marginTop: '8px' }}>
                        <StatusBadge state={item.state} />
                        {item.isBlocked && <BlockedBadge />}
                        <Text type="secondary" style={{ marginLeft: '8px' }}>Version {item.version}</Text>
                    </Space>
                </div>
            </div>
        </div>
    );
}
