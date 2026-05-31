import PortfolioPage from "@/components/portfolio-page";

export default function Home() {
  return (
    <>
      <PortfolioPage />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Gopal",
            jobTitle: "Full Stack Developer",
            email: "mailto:gopaldas3880@gmail.com",
            sameAs: [
              "https://www.linkedin.com/in/gopaldas006",
              "https://www.instagram.com/infiniteloop_dev/",
              "https://x.com/GopaalBuilds",
              "https://signal.me/#eu/x6N65ma88Oh-_RMMysI4DSdUC74RNgvQxVTTd1Uju_thnU2-SMVFyKxZdKw6wM8q",
              "https://t.me/TheUnseenBro",
              "https://github.com/Developer-Gopaal",
            ],
          }),
        }}
      />
    </>
  );
}