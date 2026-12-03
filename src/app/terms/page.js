import Link from "next/link";
import ContentPage, { Section } from "@/components/ContentPage";
import config from "@/lib/config";

export const metadata = {
  title: "Terms of Service",
  description: `The terms that govern your use of ${config.appName}: accounts, credits and payments, acceptable use of AI video generation, and intellectual property.`,
  alternates: { canonical: "/terms" },
};

const UPDATED = "December 3, 2026";

export default function TermsPage() {
  const name = config.appName;
  return (
    <ContentPage
      title="Terms of Service"
      subtitle={`Please read these Terms of Service carefully. By accessing or using ${name}, you agree to be bound by them. If you do not agree, please do not use the service.`}
      updated={UPDATED}
    >
      <Section title="1. The service">
        <p>
          {name} is an online studio that lets you generate videos with artificial intelligence from text prompts, images and
          reference material. Features, available models and generation costs may change over time as we improve the service.
        </p>
      </Section>

      <Section title="2. Eligibility and accounts">
        <ul>
          <li>You must be at least 16 years old (or the age of digital consent in your country) to use {name}.</li>
          <li>
            You can sign in with your Google account or with your own API key. You are responsible for keeping your account and API
            key secure and for all activity that happens under them.
          </li>
          <li>You must provide accurate information and may not impersonate anyone else.</li>
        </ul>
      </Section>

      <Section title="3. Credits and payments">
        <ul>
          <li>
            Generations made with our platform key consume <strong>credits</strong>. The number of credits each generation costs
            depends on the model, quality and duration you choose, and is shown in the app before you generate.
          </li>
          <li>
            Credits are purchased in packs listed on our <Link href="/pricing">Pricing page</Link>. Prices are shown in US dollars and
            may include applicable taxes depending on your location. Payments are processed securely by Stripe.
          </li>
          <li>
            Credits are added to your account after a successful payment, have no cash value, cannot be transferred or exchanged for
            money, and are used only on {name}.
          </li>
          <li>
            Because credits are digital content delivered immediately, purchases are generally non-refundable once credits have been
            used. If a generation fails because of a technical error on our side, or if you believe you were charged in error, please{" "}
            <Link href="/contact">contact us</Link> within 14 days and we will review your request and restore the credits where
            appropriate.
          </li>
          <li>
            If you use your own API key, generations are billed by the API provider under your own agreement with them, and do not
            consume {name} credits.
          </li>
          <li>We may change prices for future purchases. Credits you have already bought are not affected.</li>
        </ul>
      </Section>

      <Section title="4. Acceptable use of AI video generation">
        <p>You agree not to use {name} to create, upload or share content that:</p>
        <ul>
          <li>is illegal, or promotes or facilitates illegal activity;</li>
          <li>sexually exploits or endangers minors in any way, or contains sexual content involving minors;</li>
          <li>is sexually explicit, pornographic or contains non-consensual intimate imagery;</li>
          <li>harasses, threatens, bullies or promotes violence or hatred against people or groups;</li>
          <li>
            depicts a real person without their consent in a misleading, defamatory or harmful way, including &ldquo;deepfakes&rdquo;
            meant to deceive;
          </li>
          <li>spreads disinformation, including about elections, health or public safety, or impersonates organisations;</li>
          <li>infringes anyone&rsquo;s copyright, trademark, privacy, publicity or other rights;</li>
          <li>is used for spam, fraud, scams or malware.</li>
        </ul>
        <p>You also agree not to:</p>
        <ul>
          <li>attempt to bypass safety filters, credit limits or security measures;</li>
          <li>reverse engineer, scrape or overload the service, or resell it without our permission;</li>
          <li>present AI-generated videos as real footage in a way that could mislead people about real events.</li>
        </ul>
        <p>
          Prompts and outputs may be checked automatically by us or by our AI providers for safety. We may block generations,
          remove content and suspend or close accounts that violate these rules, without refund of credits used for prohibited
          content.
        </p>
      </Section>

      <Section title="5. Intellectual property">
        <ul>
          <li>
            <strong>Your inputs</strong> — you keep all rights to the prompts and images you provide. You confirm that you have the
            rights needed to use them, and you grant us a limited licence to process them solely to provide the service.
          </li>
          <li>
            <strong>Your outputs</strong> — subject to these Terms and the terms of the underlying AI models, you own the videos you
            generate and may use them for personal or commercial purposes. AI outputs may not be unique, and similar content may be
            generated for other users. Depending on your country, purely AI-generated content may not be protected by copyright.
          </li>
          <li>
            You are solely responsible for how you use and publish your outputs, including making sure they do not infringe the
            rights of others.
          </li>
          <li>
            <strong>Our platform</strong> — the {name} name, logo, website design, software and content (other than user content) are
            owned by us or our licensors and protected by intellectual property laws. You may not copy or use them without our
            permission.
          </li>
        </ul>
        <p>
          If you believe content on {name} infringes your rights, please send a notice through our <Link href="/contact">contact
          page</Link> with enough detail for us to identify the content. We will review it and remove infringing content.
        </p>
      </Section>

      <Section title="6. Third-party services and advertising">
        <p>
          {name} relies on third-party services such as Google (sign-in and advertising), Stripe (payments) and AI model providers.
          Your use of those services may also be subject to their own terms. The website may show ads provided by Google AdSense and
          may contain links to third-party websites that we do not control and are not responsible for. See our{" "}
          <Link href="/privacy">Privacy Policy</Link> for how advertising cookies are used.
        </p>
      </Section>

      <Section title="7. Availability and changes">
        <p>
          We work to keep {name} available and reliable, but we do not guarantee that it will be uninterrupted or error-free. AI
          generation can take time, and results can be imperfect or different from what you expected. We may modify, suspend or
          discontinue features at any time.
        </p>
      </Section>

      <Section title="8. Disclaimer and limitation of liability">
        <p>
          The service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, to the extent
          permitted by law. To the maximum extent permitted by law, {name} is not liable for indirect, incidental or consequential
          damages, or for loss of data, profits or business. Our total liability for any claim related to the service is limited to
          the amount you paid us in the 12 months before the claim. Nothing in these Terms limits rights you have as a consumer that
          cannot be limited by law.
        </p>
      </Section>

      <Section title="9. Termination">
        <p>
          You can stop using {name} at any time and ask us to delete your account. We may suspend or terminate your access if you
          breach these Terms. Sections that by their nature should survive termination (such as intellectual property and
          limitation of liability) will continue to apply.
        </p>
      </Section>

      <Section title="10. Changes to these Terms">
        <p>
          We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date shows the latest version. If you keep
          using {name} after changes take effect, you accept the updated Terms.
        </p>
      </Section>

      <Section title="11. Contact">
        <p>
          Questions about these Terms? Reach us through our <Link href="/contact">contact page</Link>.
        </p>
      </Section>
    </ContentPage>
  );
}
