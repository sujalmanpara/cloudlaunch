"use client";

import Link from "next/link";
import { ArrowLeft, Ghost } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-4">
        <div className="flex justify-center">
          <div className="relative">
            <Ghost className="w-24 h-24 text-muted-foreground/30" />
            <div className="absolute -top-2 -right-2 text-4xl">💨</div>
          </div>
        </div>
        <div>
          <h1 className="text-7xl font-bold gradient-text mb-2">404</h1>
          <p className="text-xl text-muted-foreground">
            This page has drifted into the void.
          </p>
          <p className="text-sm text-muted-foreground/60 mt-1">
            The agent you&apos;re looking for might have been redeployed elsewhere.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to CloudLaunch
        </Link>
      </div>
    </div>
  );
}
