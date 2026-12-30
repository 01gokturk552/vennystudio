import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function AdminLogout() {
  cookies().delete('admin_session');
  redirect('/admin/login');
}
