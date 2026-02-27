"use client";

import { AvatarFallback, AvatarImage, Avatar as UIAvatar } from "../ui/avatar";

interface AvatarProps {
  name?: string | null;
  url?: string | null;
  className?: string;
  square?: boolean;
}

const Avatar = ({ name, url, className, square }: AvatarProps) => {
  return (
    <UIAvatar
      className={`${className} ${square ? "rounded-sm" : "rounded-full"}`}
    >
      <AvatarFallback>{name?.charAt(0)}</AvatarFallback>
      <AvatarImage src={url!} />
    </UIAvatar>
  );
};

export default Avatar;
