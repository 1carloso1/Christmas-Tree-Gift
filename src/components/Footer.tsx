"use client";

import { footer, site } from "@/content/content";

export function Footer({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="relative z-10 px-5 pt-10 pb-16 text-center">
      <p className="font-script text-4xl text-gold">{site.sender}</p>
      <p className="mt-2 text-cream/65">{footer.text}</p>
      <button
        type="button"
        onClick={onReplay}
        className="mt-4 cursor-pointer px-4 py-3 text-sm text-cream/50 underline-offset-4 hover:text-gold hover:underline"
      >
        {footer.replay}
      </button>
    </footer>
  );
}
