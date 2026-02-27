import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface NavLinkItemProps {
  label: string;
  icon: LucideIcon;
  path: string;
}

const NavLinkItem = ({ label, icon: Icon, path }: NavLinkItemProps) => {
  return (
    <Link
      href={path}
      className="flex items-center gap-2 transition hover:bg-secondary/50 rounded-full px-4 py-2 cursor-pointer"
    >
      <Icon className="w-5 h-5" />
      {label}
    </Link>
  );
};

export default NavLinkItem;
