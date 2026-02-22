import React from 'react';
import { Button, Space, Typography, Tooltip } from 'antd';
import {
    ArrowRightOutlined,
    StopOutlined,
    PlayCircleOutlined,
    WarningOutlined
} from '@ant-design/icons';
import { workItemStatus, roles } from '../../utils/constants';

const { Text } = Typography;

export default function ActionButtons({
    item,
    user,
    actionLoading,
    handleTransition,
    setShowModal,
    handleUnblock
}) {

    const isContributor = user.role === roles.CONTRIBUTOR;

    const isReviewer = user.role === roles.REVIEWER;
    const isAdmin = user.role === roles.ADMIN;
    const isManager = user.role === roles.MANAGER;
    const isOwner = item.assignedTo?._id === user._id || item.assignedTo === user.id;

    // Permissions based on user requirements
    const hasOversight = isAdmin || isManager;
    const canBlock = hasOversight && !item.isBlocked && item.state !== workItemStatus.DONE;
    const canUnblock = hasOversight && item.isBlocked;
    const canCancel = hasOversight && !item.isBlocked && item.state !== workItemStatus.DONE && item.state !== workItemStatus.CANCELLED;

    // Transitions: Contributor moves to In Review. Reviewer moves to Done/Rework. Manager/Admin has oversight.
    const canTransition = !item.isBlocked && (
        (isContributor && isOwner) ||
        (isReviewer && item.state === workItemStatus.IN_REVIEW) ||
        hasOversight
    );

    const availableTransitions = item.availableTransitions || [];

    return (
        <Space wrap style={{ marginTop: '20px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
            {availableTransitions.map(targetState => {
                if (targetState === workItemStatus.REWORK) return null;
                if (targetState === workItemStatus.CANCELLED) return null; // Handled separately if needed
                return (
                    <Tooltip
                        key={targetState}
                        title={!canTransition ? "You don't have permission for this transition" : ""}
                    >
                        <Button
                            type="primary"
                            icon={<ArrowRightOutlined />}
                            onClick={() => handleTransition(targetState)}
                            loading={actionLoading}
                            disabled={!canTransition}
                        >
                            Move to {targetState.replace(/_/g, ' ')}
                        </Button>
                    </Tooltip>
                );
            })}

            {isReviewer && item.state === workItemStatus.IN_REVIEW && !item.isBlocked && (
                <Button
                    type="default"
                    danger
                    icon={<WarningOutlined />}
                    onClick={() => setShowModal('rework')}
                    loading={actionLoading}
                >
                    Request Rework
                </Button>
            )}

            {canCancel && (
                <Button
                    type="default"
                    danger
                    onClick={() => handleTransition(workItemStatus.CANCELLED)}
                    loading={actionLoading}
                >
                    Cancel Item
                </Button>
            )}

            {canBlock && (
                <Button
                    type="primary"
                    danger
                    icon={<StopOutlined />}
                    onClick={() => setShowModal('block')}
                    loading={actionLoading}
                >
                    Block Item
                </Button>
            )}

            {canUnblock && (
                <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={handleUnblock}
                    loading={actionLoading}
                >
                    Unblock Item
                </Button>
            )}

            {!canTransition && !item.isBlocked && isContributor && !isOwner && (
                <Text type="warning" style={{ display: 'block', width: '100%' }}>
                    * You can only transition items assigned to you.
                </Text>
            )}
            {item.isBlocked && (
                <Text type="danger" style={{ display: 'block', width: '100%' }}>
                    * Actions disabled because item is blocked.
                </Text>
            )}
        </Space>
    );
}
