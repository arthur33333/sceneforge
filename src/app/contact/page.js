import Link from "next/link";
import ContentPage, { Section } from "@/components/ContentPage";
import ContactForm from "./ContactForm";
import config from "@/lib/config";

export const metadata = {
  title: "Contact",
  description: `Contact the ${config.appName} team for support, billing questions, privacy requests, copyright notices or partnerships.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const name = config.appName;
  return (
    <ContentPage
      title={`Contact ${name}`}
      subtitle="Questions, feedback, billing issues or partnership ideas — send us a message and our team will get back to you by email, usually within 2 business days."
    >
      <Section title="Send us a message">
        <ContactForm />
      </Section>

      <Section title="What we can help with">
        <ul>
          <li><strong>Support</strong> — problems with sign-in, generations or downloads.</li>
          <li><strong>Billing</strong> — credit purchases, payment issues or credit restoration requests.</li>
          <li>
            <strong>Privacy requests</strong> — access, correction or deletion of your personal data (see our{" "}
            <Link href="/privacy">Privacy Policy</Link>).
          </li>
          <li>
            <strong>Copyright and content reports</strong> — report content that infringes your rights or breaks our{" "}
            <Link href="/terms">Terms of Service</Link>.
          </li>
          <li><strong>Business and partnerships</strong> — collaborations, press and advertising enquiries.</li>
        </ul>
        <p>Please include the email address linked to your account so we can find it quickly. Never send us your password or API key.</p>
      </Section>
    </ContentPage>
  );
}
