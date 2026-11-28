"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const path = usePathname();
  return (
    <header>
      <div className="wrap">
        <nav aria-label="Main">
          <Link className="logo" href="/">funngro<span /></Link>
          <ul>
            <li><Link href="/" className={path === "/" ? "on" : ""}>Home</Link></li>
            <li><Link href="/earn" className={path === "/earn" ? "on" : ""}>How to earn</Link></li>
            <li><Link className="btn" href="/earn">Start earning</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
