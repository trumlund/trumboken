import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-4 bg-neutral-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6">KONTAKT</h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Har du frågor om våra böcker, söker du samarbeten eller vill du bara 
            veta mer om Trumboken? Vi hörs gärna!
          </p>
        </header>

        <div className="mx-auto max-w-md rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-sm">
          <h2 className="mb-3 text-xl font-bold">E-post</h2>
          <a
            href="mailto:info@chreator.se"
            className="inline-flex items-center gap-2 font-semibold text-brand underline underline-offset-4"
          >
            <Mail size={20} aria-hidden="true" />
            info@chreator.se
          </a>
        </div>
      </div>
    </div>
  );
}
