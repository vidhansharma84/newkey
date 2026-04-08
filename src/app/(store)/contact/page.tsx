import StoreHeader from "@/app/components/StoreHeader";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 font-[family-name:var(--font-space-grotesk)]">Contact Support</h1>
        <p className="text-gray-500 mb-8">Have a question? We&apos;d love to help.</p>
        <ContactForm />
      </div>
    </div>
  );
}
