import { cookies } from 'next/headers';
import AdminDashboard from '@/components/admincomponents/AdminDashboard';

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get('admin_session')?.value;
  
  return <AdminDashboard />;
}