'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const links = [
    { text: 'Home', href: '/' },
    { text: 'About', href: '/about' },
    { text: 'Projects', href: '/Pages/projects' },
    { text: 'Services', href: '/services' },
    { text: 'Staff', href: '/staff' },
    { text: 'Contact', href: '/contact' },
  ];

  return (
    <header className="absolute top-0 left-0 h-[10vh] z-20 flex justify-between items-center px-30 w-full">
      
      {/* Logo placeholder */}
      <div className="h-20 w-20 bg-neutral-950 rounded-full" />

      <nav className="flex gap-20 bg-neutral-900 rounded-full py-4 px-15">
        {links.map((link, i) => {
          const isActive =
            pathname === link.href ||
            (link.href !== '/' && pathname.startsWith(link.href));

          return (
            <Link
              key={i}
              href={link.href}
              className={`transition-colors ${
                isActive ? 'text-white' : 'text-neutral-300 hover:text-neutral-100'
              }`}
            >
              {link.text}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
