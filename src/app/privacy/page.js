import Link from "next/link";
import ContentPage, { Section } from "@/components/ContentPage";
import config from "@/lib/config";

export const metadata = {
  title: "Privacy Policy",
  description: `Learn how ${config.appName} collects, uses and protects your data, how cookies and Google AdSense advertising work, and what rights you have.`,
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 3, 2026";

export default function PrivacyPage() {
  const name = config.appName;
  return (
    <ContentPage
      title="Privacy Policy"
      subtitle={`This Privacy Policy explains what information ${name} collects when you visit or use the website ${config.siteUrl}, how we use it, who we share it with and the choices you have.`}
      updated={UPDATED}
    >
      <Section title="1. Who we are">
        <p>
          {name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) operates an online AI video generation studio. We are the data
          controller for the personal data processed through this website. You can reach us at any time through our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Section>

      <Section title="2. Information we collect">
        <p>We only collect the information we need to run the service:</p>
        <ul>
          <li>
            <strong>Account information</strong> — when you sign in with Google, we receive your name, email address and profile
            picture. If you sign in with your own API key, we store that key so it can be used for your generations.
          </li>
          <li>
            <strong>Content you provide</strong> — the text prompts you write, the images you upload as references and the videos
            generated for you, which are saved in your gallery.
          </li>
          <li>
            <strong>Payment information</strong> — purchases of credit packs are processed by Stripe. We receive a confirmation of
            the payment and the number of credits purchased; we never see or store your full card details.
          </li>
          <li>
            <strong>Usage and technical data</strong> — such as your IP address, browser type, device information, pages visited
            and the date and time of your visit, collected through server logs and cookies.
          </li>
          <li>
            <strong>Messages</strong> — the name, email address and message you send us through the contact form.
          </li>
        </ul>
      </Section>

      <Section title="3. How we use your information">
        <ul>
          <li>To create and manage your account and keep you signed in.</li>
          <li>To generate, store and display your videos.</li>
          <li>To process payments and keep track of your credit balance.</li>
          <li>To answer your questions and support requests.</li>
          <li>To keep the service secure, prevent fraud and abuse, and enforce our <Link href="/terms">Terms of Service</Link>.</li>
          <li>To understand how the website is used and improve it.</li>
          <li>To display advertising, as described in section 5.</li>
        </ul>
        <p>
          Depending on the case, we rely on the performance of our contract with you, our legitimate interests, compliance with
          legal obligations, or your consent (for example for advertising cookies where consent is required).
        </p>
      </Section>

      <Section title="4. Cookies and similar technologies">
        <p>
          Cookies are small text files stored on your device. We use:
        </p>
        <ul>
          <li>
            <strong>Essential cookies</strong> — required for sign-in, session security and payment flows. The site cannot work
            properly without them.
          </li>
          <li>
            <strong>Preference cookies</strong> — remember settings such as your display theme.
          </li>
          <li>
            <strong>Advertising and measurement cookies</strong> — set by Google and its partners to show ads, limit how often you
            see the same ad and measure ad performance (see section 5).
          </li>
        </ul>
        <p>
          You can block or delete cookies in your browser settings. Blocking essential cookies may prevent you from signing in.
        </p>
      </Section>

      <Section title="5. Advertising — Google AdSense and third-party partners">
        <p>
          We use Google AdSense, an advertising service provided by Google LLC, to display ads on this website. In connection with
          this:
        </p>
        <ul>
          <li>
            Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website and other
            websites.
          </li>
          <li>
            Google&rsquo;s use of advertising cookies (such as the DoubleClick cookie) enables it and its partners to serve ads to
            you based on your visits to this site and/or other sites on the Internet.
          </li>
          <li>
            You may opt out of personalised advertising by visiting{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. You can also
            opt out of some third-party vendors&rsquo; use of cookies for personalised advertising at{" "}
            <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">www.aboutads.info</a> or, in
            Europe, <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener noreferrer">www.youronlinechoices.eu</a>.
          </li>
          <li>
            Learn more about how Google uses information from sites that use its services at{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              policies.google.com/technologies/partner-sites
            </a>{" "}
            and in the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.
          </li>
        </ul>
        <p>
          If you do not consent to personalised advertising, Google may still show non-personalised ads, which are based on
          general context such as the page content or your approximate location rather than your browsing history.
        </p>
      </Section>

      <Section title="6. Consent management">
        <p>
          Visitors from the European Economic Area, the United Kingdom and Switzerland are asked for their consent before
          non-essential cookies — including advertising cookies — are placed on their device. Consent is collected through a
          consent message that complies with the IAB Transparency &amp; Consent Framework, as required by Google&rsquo;s EU User
          Consent Policy. You can accept, refuse or customise your choices, and you can change or withdraw your consent at any time
          through the &ldquo;Privacy and cookie settings&rdquo; option offered by the consent message, or by clearing the cookies
          stored in your browser. Withdrawing consent does not affect processing carried out before the withdrawal.
        </p>
        <p>
          Residents of US states with privacy laws (such as California) may opt out of the &ldquo;sale&rdquo; or
          &ldquo;sharing&rdquo; of personal information for targeted advertising using the same settings or by contacting us.
        </p>
      </Section>

      <Section title="7. Who we share information with">
        <p>We do not sell your personal data. We share it only with service providers that help us run {name}:</p>
        <ul>
          <li><strong>Google</strong> — sign-in (Google OAuth) and advertising (Google AdSense).</li>
          <li><strong>Stripe</strong> — payment processing.</li>
          <li><strong>AI generation providers</strong> — your prompts and reference images are sent to our AI video provider (MuAPI) solely to generate your videos.</li>
          <li><strong>Hosting and infrastructure providers</strong> — such as Netlify, which hosts the website, and our database provider.</li>
          <li><strong>Authorities</strong> — when required by law or to protect our rights, users or the public.</li>
        </ul>
        <p>
          Some of these providers are located outside your country, including in the United States. When data is transferred
          internationally, we rely on appropriate safeguards such as the European Commission&rsquo;s Standard Contractual Clauses.
        </p>
      </Section>

      <Section title="8. Data retention">
        <p>
          We keep your account data and generated videos for as long as your account is active. You can delete individual creations
          at any time, or ask us to delete your account. Payment records are kept for as long as required by tax and accounting laws.
          Contact messages are kept only as long as needed to handle your request.
        </p>
      </Section>

      <Section title="9. Your rights">
        <p>Depending on where you live (for example under the GDPR or the CCPA), you have the right to:</p>
        <ul>
          <li>access the personal data we hold about you and receive a copy of it;</li>
          <li>correct inaccurate data;</li>
          <li>request deletion of your data;</li>
          <li>object to or restrict certain processing, including for advertising;</li>
          <li>receive your data in a portable format;</li>
          <li>withdraw your consent at any time;</li>
          <li>lodge a complaint with your local data protection authority.</li>
        </ul>
        <p>
          To exercise any of these rights, please write to us through our <Link href="/contact">contact page</Link>. We will answer
          within 30 days. We will never discriminate against you for exercising your rights.
        </p>
      </Section>

      <Section title="10. Security">
        <p>
          We use industry-standard measures such as encrypted HTTPS connections and access controls to protect your data. No method
          of transmission or storage is 100% secure, but we work to protect your information and fix any issue promptly.
        </p>
      </Section>

      <Section title="11. Children's privacy">
        <p>
          {name} is not intended for children under 16, and we do not knowingly collect personal data from them. If you believe a
          child has provided us with personal data, please contact us so we can delete it.
        </p>
      </Section>

      <Section title="12. Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date at the top of this page shows when
          it was last changed. Significant changes will be highlighted on the website.
        </p>
      </Section>

      <Section title="13. Contact">
        <p>
          For any question about this policy or your personal data, please use our <Link href="/contact">contact page</Link>.
        </p>
      </Section>
    </ContentPage>
  );
}
