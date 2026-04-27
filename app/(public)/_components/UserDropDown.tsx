"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSignout } from "@/hooks/use-signout";
import { authClient } from "@/lib/auth-client";
import { LogOut } from "lucide-react";

export default function UserDropDown() {
    const { data: session } = authClient.useSession();
    const handleSignOut = useSignout() 

    const userName = session?.user?.name ?? "User";
    const userEmail = session?.user?.email ?? "";
    const userImage = session?.user?.image ?? "";

    const initials = userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="rounded-full outline-none ring-ring focus-visible:ring-2">
                    <Avatar className="size-9 cursor-pointer">
                        <AvatarImage src={userImage} alt={userName} />
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="flex items-center gap-3 p-3">
                    <Avatar className="size-10">
                        <AvatarImage src={userImage} alt={userName} />
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col space-y-0.5 overflow-hidden">
                        <p className="text-sm font-medium leading-none truncate">
                            {userName}
                        </p>
                        <p className="text-xs text-muted-foreground leading-none truncate">
                            {userEmail}
                        </p>
                    </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onClick={handleSignOut}
                    className="cursor-pointer text-destructive focus:text-destructive"
                >
                    <LogOut className="mr-2 size-4" />
                    Logout
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}