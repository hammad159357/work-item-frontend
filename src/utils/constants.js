export const roles = {
    ADMIN: "admin",
    CONTRIBUTOR: "contributor",
    REVIEWER: "reviewer",
    MANAGER: "manager",
};

export const workItemStatus = {
    DRAFT: "DRAFT",
    OPEN: "OPEN",
    IN_PROGRESS: "IN_PROGRESS",
    IN_REVIEW: "IN_REVIEW",
    DONE: "DONE",
    REWORK: "REWORK",
    CANCELLED: "CANCELLED",
};

export const validTransitions = {
    [workItemStatus.DRAFT]: [workItemStatus.OPEN],
    [workItemStatus.OPEN]: [workItemStatus.IN_PROGRESS],
    [workItemStatus.IN_PROGRESS]: [workItemStatus.IN_REVIEW],
    [workItemStatus.IN_REVIEW]: [workItemStatus.DONE, workItemStatus.REWORK],
    [workItemStatus.REWORK]: [workItemStatus.IN_PROGRESS], // Rework usually goes back to progress
    [workItemStatus.DONE]: [],
    [workItemStatus.CANCELLED]: [],
};

export const statusColors = {
    DRAFT: "#E2E8F0",
    OPEN: "#DBEAFE",
    IN_PROGRESS: "#FEF3C7",
    IN_REVIEW: "#E0E7FF",
    DONE: "#D1FAE5",
    REWORK: "#FEE2E2",
    CANCELLED: "#F3F4F6",
};
