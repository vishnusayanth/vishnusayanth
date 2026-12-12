"use client";

export default function Copyright({ name }) {
  return (
    <footer className="mt-20 pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-inkMuted code-font">
      <p>
        © {new Date().getFullYear()} {name}. All rights reserved.
      </p>
      <p className="tracking-wide">Crafted with precision &amp; curiosity.</p>
    </footer>
  );
}
