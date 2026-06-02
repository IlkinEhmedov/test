// components/layout/Navbar.jsx
import Link from "next/link";

export default function Navbar({ locale, navItems }) {
  return (
    <nav>
      <ul>
        {navItems.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}