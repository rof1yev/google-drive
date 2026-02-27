import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useClerk, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Avatar from "./avatar";
import { useCallback } from "react";

const UserBox = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();

  const logout = useCallback(() => {
    signOut(() => router.push("/auth/sign-in"));
  }, [router, signOut]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div role="button">
          <Avatar name={user?.fullName} url={user?.imageUrl} />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-80"
        alignOffset={11}
        forceMount
      >
        <div className="flex flex-col space-y-4 p-2">
          <p className="text-xs font-medium leading-none text-muted-foreground">
            {user?.emailAddresses[0]?.emailAddress}
          </p>

          <div className="flex items-center gap-x-2">
            <div className="rounded-md bg-secondary p-1">
              <Avatar
                name={user?.fullName}
                url={user?.imageUrl}
                className="w-8 h-8"
                square
              />
            </div>
            <div className="space-y-1">
              <p className="text-sm line-clamp-1">{user?.fullName}</p>
            </div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            asChild
            onClick={logout}
            className="w-full cursor-pointer text-muted-foreground hover:!bg-red-500/90 hover:!text-white transition-colors"
          >
            <div role="button">Log out</div>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserBox;
