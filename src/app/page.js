'use client';

import React, { useEffect } from 'react';
import { Layout } from 'antd';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import WorkItemDashboard from '../components/workItemList/WorkItemDashboard';
import LoadingState from '../components/shared/LoadingState';

const { Content } = Layout;

export default function Home() {
  const { user, logout, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading || (!user)) {
    return <LoadingState />;
  }

  if (!user) return null;

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <DashboardHeader user={user} logout={logout} />

      <Content style={{ padding: '24px' }}>
        <WorkItemDashboard user={user} />
      </Content>
    </Layout>
  );
}
