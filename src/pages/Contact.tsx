import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-4 bg-neutral-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6">KONTAKT</h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Har du frågor om böckerna, har du idéer för ett samarbete eller vill du bara
            veta mer om Trumboken? Hör av dig!
          </p>
        </header>

        <div className="mx-auto max-w-md rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-sm">
          <h2 className="mb-3 text-xl font-bold">Christer Teglund</h2>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <Mail size={20} aria-hidden="true" />
            <span>E-post:</span>
            <a
              href="mailto:christerteglund@gmail.com"
              className="font-semibold text-brand underline underline-offset-4"
            >
              christerteglund@gmail.com
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-md rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-sm">
          <h2 className="mb-3 text-xl font-bold">Kontakt för återförsäljare / Distributör</h2>
          <p className="mb-2">Notposten AB</p>
          <a
            href="https://notposten.se/"
            className="font-semibold text-brand underline underline-offset-4"
          >
            notposten.se
          </a>
        </div>
      </div>
    </div>
  );
}
