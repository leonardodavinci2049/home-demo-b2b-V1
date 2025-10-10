/**
 * MainHeader Component
 * Main header with logo, search bar and action icons
 */

"use client";

import Link from "next/link";
import { Search, MessageCircle, User, ShoppingCart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ModeToggle from "@/components/theme/mode-toggle";

export default function MainHeader() {
  return (
    <header className="bg-card border-b border-border py-4 px-4">
      <div className="container mx-auto max-w-7xl flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <h1 className="text-2xl font-bold text-primary">CAIXAFECHADA</h1>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="search"
            placeholder="O que você procura?"
            className="w-full pl-10 bg-background"
          />
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="hidden lg:flex items-center gap-2"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm">Fale Conosco</span>
          </Button>

          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <User className="h-5 w-5" />
            <span className="text-sm hidden md:inline">
              Entre / Cadastre-se
            </span>
          </Button>

          <Button variant="ghost" size="sm" className="relative">
            <ShoppingCart className="h-5 w-5" />
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              3
            </Badge>
          </Button>

          {/* Theme Toggle */}
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
