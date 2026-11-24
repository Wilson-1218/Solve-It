"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { messages } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { locale } = useLocale();

  return (
    <div className="mx-auto max-w-xl px-4 py-20">
      <h1 className="font-heading text-4xl font-medium">{messages.error.title[locale]}</h1>
      <p className="mt-3 leading-7 text-muted-foreground">{messages.error.body[locale]}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={() => reset()}>{messages.error.retry[locale]}</Button>
        <Link href="/topics" className={cn(buttonVariants({ variant: "outline" }))}>
          {messages.error.topics[locale]}
        </Link>
      </div>
    </div>
  );
}
