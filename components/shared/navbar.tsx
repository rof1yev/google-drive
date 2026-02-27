"use client";

import Image from "next/image";
import Link from "next/link";
import { ModeToggle } from "./mode-toggle";
import { HelpCircleIcon, LucideIcon, SettingsIcon } from "lucide-react";
import { useAuth, UserButton } from "@clerk/nextjs";
import UserBox from "./user-box";

const Navbar = () => {
  const { userId } = useAuth();

  return (
    <nav className="h-[7vh] fixed inset-0 z-30 bg-[#f6f9fc] dark:bg-[#1f1f1f] flex items-center justify-between px-4">
      <Link href="/">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            width={40}
            height={40}
            loading="lazy"
            alt="Logo"
          />
          <span className="text-xl opacity-75">Google Drive</span>
        </div>
      </Link>

      <div className="flex items-center space-x-2">
        {[HelpCircleIcon, SettingsIcon].map((Icon: LucideIcon, idx: number) => (
          <div
            key={idx}
            role="button"
            className="p-3 hover:bg-secondary rounded-full transition cursor-pointer"
          >
            <Icon className="w-5 h-5 opacity-75" />
          </div>
        ))}
        <ModeToggle />

        {userId && <UserBox />}
      </div>
    </nav>
  );
};

export default Navbar;
