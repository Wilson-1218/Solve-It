"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export default function NotFound() {
  const { locale } = useLocale();

  return (
    <div className="mx-auto max-w-xl px-4 py-20">
      <h1 className="font-heading text-4xl font-medium">{messages.notFound.title[locale]}</h1>
      <p className="mt-3 leading-7 text-muted-foreground">{messages.notFound.body[locale]}</p>
      <Link href="/" className={cn(buttonVariants(), "mt-6")}>
        {messages.notFound.home[locale]}
      </Link>
    </div>
  );
}
