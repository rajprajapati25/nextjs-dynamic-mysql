import { cookies } from 'next/headers';
import UserDashboard from '@/components/usercomponents/UserDashboard';

export default async function UserDashboardPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('user_session')?.value;
  let userData = null;

  if (sessionCookie) {
    try {
      userData = JSON.parse(sessionCookie);
    } catch (e) {
      userData = null;
    }
  }

  return <UserDashboard user={userData} />;
}