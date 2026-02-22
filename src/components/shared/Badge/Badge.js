import React from 'react';
import { Tag } from 'antd';
import { workItemStatus, statusColors } from '../../../utils/constants';

export const StatusBadge = ({ state }) => {
    const statusMap = {
        'DRAFT': 'default',
        'OPEN': 'cyan',
        'IN_PROGRESS': 'blue',
        'IN_REVIEW': 'purple',
        'DONE': 'green',
        'REWORK': 'orange',
        'CANCELLED': 'error',
    };

    return (
        <Tag color={statusMap[state] || 'default'}>
            {state?.replace(/_/g, ' ')}
        </Tag>
    );
};

export const BlockedBadge = ({ className = '' }) => (
    <Tag color="error" className={className} style={{ fontWeight: 'bold' }}>BLOCKED</Tag>
);

export default function Badge({ children, type }) {
    return <Tag color={type}>{children}</Tag>;
}
