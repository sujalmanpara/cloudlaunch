"use client";

import { Breadcrumb } from "./breadcrumb";
import { UserMenu } from "./user-menu";
import { MobileNav } from "./mobile-nav";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <MobileNav />
      <Breadcrumb className="hidden md:flex" />
      <div className="ml-auto flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">3</span>
        </Button>
        <UserMenu />
      </div>
    </header>
  );
}
