import Link from 'next/link';
import { logout } from '@/app/admin/actions';
import { getAdmin } from '@/lib/auth';
import NavLinks from './NavLinks';

export default function AdminNav() {
  const admin = getAdmin();
  return (
    <header className="no-print glass sticky top-0 z-20 rounded-none border-x-0 border-t-0 !bg-white/75">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm">
        <Link href="/admin" className="font-semibold text-sea">Guest Check-in</Link>
        <NavLinks showIncome={!!admin?.houses.includes('*')} />
        <form action={logout} className="ml-auto flex items-center gap-3">
          <span className="hidden text-neutral-500 sm:inline">{admin?.user}</span>
          <button className="text-neutral-500 hover:underline">Log out</button>
        </form>
      </div>
    </header>
  );
}
