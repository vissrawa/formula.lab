import Link from "next/link";
import Image from "next/image";
import SiteMenu from "@/app/components/home/SiteMenu";
import NewsCarousel from "@/app/components/home/Newscarousel";
import "./home.css";

const tiles = [
  { title: "Sponsor Us!", sub: "Click here to find out how", photo: "Car photo here", src: "/home/tile-sponsor-us.jpg", href: "/sponsors", wide: true },
  { title: "About the Team", photo: "Photo of people collaborating", src: "/home/fullTeam.png", href: "/about" },
  { title: "Our Car", photo: "Car photo here", src: "/home/car.jpg", href: "/our-car" },
  { title: "Our Sponsors", photo: "Someone wearing clear team uniform here", src: "/home/IMT.jpg", href: "/sponsors" },
  { title: "Join Us", photo: "Team photo here", src: "/home/ward.jpg", href: "/join" },
  { title: "Contact Us", photo: "People talking here", src: "/home/openDay.jpg", href: "/contact" },
];

const socials = [
  { label: "Instagram", short: "IG", href: "#" },
  { label: "LinkedIn", short: "in", href: "#" },
  { label: "TikTok", short: "TT", href: "#" },
];

const tickerWords = ["Design", "Build", "Test", "Race"];

export default function Home() {
  return (
    <div className="home">
      <SiteMenu />

      <main>
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__bg" aria-hidden="true">
            <div className="hero__grid" />
            <span className="hero__stripe hero__stripe--a" />
            <span className="hero__stripe hero__stripe--b" />
            <span className="hero__stripe--c hero__stripe" />
            <div className="hero__speeds">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="hero__inner">
            <div>
              <p className="hero__eyebrow">SETU Carlow &middot; Formula Student</p>
              <h1 className="hero__title" id="hero-title">
                <span>Design.</span>
                <span>Build.</span>
                <span className="hero__title-accent">Race.</span>
              </h1>
              <p className="hero__lead">
                Students from SETU designing, building and racing a Formula Student car.
                Follow the build, meet the team and find out how you can get involved.
              </p>
              <div className="hero__cta">
                <Link href="/sponsors" className="btn btn--primary">Sponsor us</Link>
                <Link href="/join" className="btn btn--ghost">Join the team</Link>
              </div>
            </div>

            <div className="hero__visual">
              <Image
                src="/home/birdLogo.png"
                alt="The SETU Formula Bird Logo"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 45vw"
                className="hero__img"
              />
            </div>
          </div>
        </section>

        {/* Ticker */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...Array(2)].flatMap((_, round) =>
              [...Array(3)].flatMap((__, repeat) =>
                tickerWords.map((word) => (
                  <span className="ticker__item" key={`${round}-${repeat}-${word}`}>
                    {word}
                  </span>
                )),
              ),
            )}
          </div>
        </div>

        {/* News */}
        <section className="section" aria-labelledby="news-title">
          <div className="section__head reveal">
            <h2 className="section__title" id="news-title">Latest news</h2>
            <span className="section__rule" />
          </div>
          <NewsCarousel />
        </section>

        {/* Explore tiles */}
        <section className="section" aria-labelledby="explore-title" style={{ paddingTop: 0 }}>
          <div className="section__head reveal">
            <h2 className="section__title" id="explore-title">Explore</h2>
            <span className="section__rule" />
          </div>

          <div className="tiles">
            {tiles.map((tile, i) => (
              <Link
                key={tile.title}
                href={tile.href}
                className={`tile reveal${tile.wide ? " tile--wide" : ""}`}
              >
                <div className="tile__photo">
                  {tile.src ? (
                    <Image
                      src={tile.src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 40vw"
                      className="tile__img"
                    />
                  ) : (
                    <span className="tile__photo-label">{tile.photo}</span>
                  )}
                </div>
                <div className="tile__body">
                  <span className="tile__index">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="tile__title">{tile.title}</h3>
                  {tile.sub && <p className="tile__sub">{tile.sub}</p>}
                  <span className="tile__arrow" aria-hidden="true">&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Socials */}
        <section className="socials" aria-labelledby="socials-title">
          <div className="socials__inner">
            <h2 className="socials__title" id="socials-title">Follow the build</h2>
            <div className="socials__list">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="social" aria-label={s.label}>
                  <span className="social__short" aria-hidden="true">{s.short}</span>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        &copy; {new Date().getFullYear()} SETU Formula Student
      </footer>
    </div>
  );
}
