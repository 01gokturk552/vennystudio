import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default async function AdminLogout() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
  redirect('/admin/login');
}
