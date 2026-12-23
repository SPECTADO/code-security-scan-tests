const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Job Console",
  url: "https://console.example.com",
};

export default function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>Internal console for background jobs.</p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }}
      />
    </main>
  );
}
