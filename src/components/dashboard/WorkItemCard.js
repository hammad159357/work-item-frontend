import React from 'react';
import Link from 'next/link';
import { workItemStatus } from '../../utils/constants';
import { workItemStatus } from '../../utils/constants';
import styles from '../../app/dashboard.module.css';
import { StatusBadge, BlockedBadge } from '../shared/Badge/Badge';

export default function WorkItemCard({ item }) {
    return (
        <Link
            href={`/work-items/${item.id || item._id}`}
            className={styles.itemCard}
        >
            <div className={styles.itemMain}>
                <div className={styles.itemTitle}>{item.title}</div>
                <div className={styles.itemMeta}>
                    Assigned to: {item.assignedTo?.firstName || 'Unassigned'} • Updated {new Date(item.updatedAt).toLocaleDateString()}
                </div>
            </div>
            <div>
                <StatusBadge state={item.state} />
                {item.isBlocked && <BlockedBadge className={styles.blockedBadge} />}
            </div>
        </Link>
    );
}
