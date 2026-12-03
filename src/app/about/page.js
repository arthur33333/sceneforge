import Link from "next/link";
import ContentPage, { Section } from "@/components/ContentPage";
import config from "@/lib/config";

export const metadata = {
  title: "About",
  description: `Discover ${config.appName}, the AI video studio that turns your ideas, prompts and images into cinematic videos — our mission and how it works.`,
  alternates: { canonical: "/about" },
};

const STEPS = [
  {
    title: "Describe your scene",
    text: "Write a prompt describing what you want to see — the subject, the action, the camera movement, the lighting and the mood.",
  },
  {
    title: "Add images (optional)",
    text: "Upload an image to animate it, or reference images to keep a character, product or style consistent across your shots.",
  },
  {
    title: "Choose your settings",
    text: "Pick a model speed (lite, fast or quality), the aspect ratio and the duration that fit your project and budget.",
  },
  {
    title: "Generate and download",
    text: "Our AI engine renders your video in a few minutes. Preview it, download it in MP4 and find all your creations in your gallery.",
  },
];

export default function AboutPage() {
  const name = config.appName;
  return (
    <ContentPage
      title={`About ${name}`}
      subtitle={`${name} is an AI video studio that helps creators, marketers and storytellers turn ideas into cinematic videos — no camera, crew or editing software required.`}
    >
      <Section title="Our mission">
        <p>
          Video is the most powerful way to tell a story, but producing it has always required expensive equipment, time and
          technical skills. Our mission is to make high-quality video creation accessible to everyone. With {name}, anyone can
          bring a scene to life from a few lines of text or a single image, test creative ideas in minutes and focus on what
          matters most: the story.
        </p>
      </Section>

      <Section title="What you can do with it">
        <ul>
          <li><strong>Text to video</strong> — generate a complete video clip from a written description.</li>
          <li><strong>Image to video</strong> — animate a photo, illustration or product shot.</li>
          <li><strong>Reference to video</strong> — keep characters and styles consistent by guiding the AI with reference images.</li>
          <li><strong>Personal gallery</strong> — keep, preview and download every video you create.</li>
        </ul>
        <p>
          Creators use {name} for social media content, ads and product demos, storyboards and pre-visualisation, music videos,
          education and personal projects.
        </p>
      </Section>

      <Section title="How it works">
        <ol className="grid gap-4 sm:grid-cols-2">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-lg border border-divider bg-bg-card p-5 space-y-2 list-none">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {i + 1}
              </span>
              <h3 className="font-semibold text-primary-text">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p>
          Behind the scenes, {name} relies on state-of-the-art video generation models, including the Veo 3.1 engine, accessed
          through trusted AI infrastructure partners. Generations made with our platform use credits, which you can buy in simple
          one-time packs on our <Link href="/pricing">Pricing page</Link> — no subscription required. Advanced users can also
          connect their own API key.
        </p>
      </Section>

      <Section title="Responsible AI">
        <p>
          We believe AI should be used to create, not to deceive or harm. Our <Link href="/terms">Terms of Service</Link> forbid
          misleading deepfakes, explicit or hateful content and the use of other people&rsquo;s work or likeness without
          permission, and generations go through automated safety checks. We are transparent about how we handle your data — read
          our <Link href="/privacy">Privacy Policy</Link> to learn more.
        </p>
      </Section>

      <Section title="Get in touch">
        <p>
          Have a question, a suggestion or a partnership idea? We&rsquo;d love to hear from you — visit our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Section>
    </ContentPage>
  );
}
