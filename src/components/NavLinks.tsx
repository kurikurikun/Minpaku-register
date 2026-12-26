'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLinks({ showIncome }: { showIncome: boolean }) {
  const path = usePathname();
  const under = (href: string) => path === href || path.startsWith(`${href}/`);
  const links = [
    // A single booking (/admin/b/…) belongs to Bookings.
    { href: '/admin', label: 'Bookings', on: path === '/admin' || under('/admin/b') },
    { href: '/admin/register', label: 'Register 名簿', on: under('/admin/register') },
    ...(showIncome ? [{ href: '/admin/income', label: 'Income', on: under('/admin/income') }] : []),
  ];
  return (
    <nav className="flex items-center gap-1">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          aria-current={l.on ? 'page' : undefined}
          className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${l.on ? 'bg-ink font-semibold text-white' : 'hover:bg-black/5'}`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
