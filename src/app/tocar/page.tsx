import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tocar — awurster.com",
  description: "A playable instrument and drum sequencer.",
};

export default function Tocar() {
  return (
    <iframe
      className="tocar"
      title="Tocar interactive instrument"
      src="https://www-awurster-com-nextjs-v2025.pages.dev/"
      referrerPolicy="no-referrer"
      allow="autoplay"
    />
  );
}
