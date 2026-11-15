'use client';

import Link from "next/link";
import {menuList} from "@/lib/menu-list";
import React from "react";
import { usePathname } from "next/navigation";

export default function NavbarComponent() {

const pathName = usePathname();


  return (
    <nav className="bg-gray-800 text-white p-4">
      {/* <Link href="/product">Product</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/privacy">Privacy</Link> */}
      {menuList.map((p) => (
        <Link key={p.url} href={p.url}>
          {p.name}
        </Link>
      ))}
    </nav>
  );
}
