# Work Item Management System - Frontend

This is the frontend application for the Work Item Management System, built with **Next.js**, **Ant Design**, and **React Context**.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd work-items-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env.local` file in the root directory and add your backend API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Project Overview & Flow

The system manages work items through a role-based lifecycle.

### Roles
- **Admin**: Full system access, oversight, and assignment.
- **Manager**: Oversight over all work items. Can create, assign, block, unblock, and cancel items.
- **Contributor**: Standard user who creates work items and manages the state of items assigned to them.
- **Reviewer**: Responsible for approving items or requesting rework.

### Work Item Lifecycle Flow
1. **Creation**: Both **Managers** and **Contributors** can create work items. Initial state is `DRAFT`.
2. **Assignment**: Items move to an actionable state only after a **Manager** or **Admin** assigns them to a user.
3. **Execution**: 
   - Once assigned, the **Contributor** (owner) can move the item through: `DRAFT` -> `OPEN` -> `IN_PROGRESS` -> `IN_REVIEW`.
4. **Approval**: 
   - A **Reviewer** inspects items in the `IN_REVIEW` state.
   - They can either approve the item (`DONE`) or request `REWORK`.
   - If `REWORK` is requested, the item moves back to `IN_PROGRESS` for the contributor to address.
5. **Oversight**: **Managers** and **Admins** can `BLOCK`, `UNBLOCK`, or `CANCEL` items at any point in the lifecycle (except when `DONE`).

---

## 🛠️ Tech Stack

- **Next.js**: React framework for production.
- **Ant Design (antd)**: Enterprise-class UI design language and React component library.
- **React Context**: Used for global state management (Authentication).
- **React Toastify**: For elegant user notifications.
- **Axios**: For API communication.

## 📂 Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components (Dashboard, Detail, Shared).
- `src/context`: Authentication context and providers.
- `src/utils`: API helpers, constants, and utility functions.