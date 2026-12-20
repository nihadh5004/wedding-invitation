import React, { useEffect, useState } from "react";
import childhoodPhoto from "./childhoodphoto.jpeg";

const names = {
  groom: "Muhammed Ashfaq",
  bride: "Fathima Shahana",
};

const venueMapUrl = "https://www.google.com/maps?q=11.644652366638184,75.75154876708984&z=17&hl=en";

const weddingDate = new Date("2027-01-10T00:00:00+05:30");

function getTimeRemaining() {
  const difference = weddingDate.getTime() - Date.now();

  if (difference <= 0) return null;

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function Flower({ className = "" }) {
  return (
    <svg
      className={`flower ${className}`}
      viewBox="0 0 150 220"
      aria-hidden="true"
    >
      <path d="M74 218c2-70 3-133 1-200" />
      <path d="M75 101C55 84 39 85 26 94c18 5 34 3 49-2" />
      <path d="M75 141c19-18 37-18 52-9-17 8-35 8-52 0" />
      <path d="M75 63c17-13 31-13 42-6-13 7-27 7-42 0" />
      <circle cx="75" cy="19" r="7" />
      <path d="M74 20C48 11 48 45 73 27C54 52 88 57 77 28C92 48 113 25 82 21C106 9 83-10 77 13C68-10 48 5 70 20" />
    </svg>
  );
}

function GeometricRosette({ className = "" }) {
  return (
    <svg
      className={`geometric-rosette ${className}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="77" />
      <rect x="46" y="46" width="108" height="108" rx="3" />
      <rect
        x="46"
        y="46"
        width="108"
        height="108"
        rx="3"
        transform="rotate(45 100 100)"
      />
      <circle cx="100" cy="100" r="39" />
      <circle cx="100" cy="100" r="8" />
    </svg>
  );
}

function ShareInvitation() {
  const [status, setStatus] = useState("");
  const url = window.location.origin + window.location.pathname;
  const message = `Hey! 😊❤️

I’m getting married on Sunday, January 10th, 2027! I’d love to have your presence and blessings on my special day.

Check out the invitation here 💌
${url}`;

  async function copyInvitation() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Invitation copied");
    } catch {
      setStatus("Select the message above to copy it manually.");
    }
  }

  return (
    <details className="share-card">
      <summary>Share invitation</summary>
      <img src="/wedding-preview.png" width="1200" height="630" loading="lazy"
        alt="Ashfaq and Shahana as children · Nikkah on 10 January 2027" />
      <p>{message}</p>
      <div className="share-actions">
        <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
          Share on WhatsApp
        </a>
        <button type="button" onClick={copyInvitation}>Copy message</button>
      </div>
      <small role="status">{status}</small>
    </details>
  );
}

function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(getTimeRemaining);

  useEffect(() => {
    document.body.style.overflow = introOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introOpen]);

  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    sections.forEach((section) => section.classList.add("reveal-section"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeRemaining(getTimeRemaining());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className={introOpen ? "" : "invitation-open"}>
      <div className={`envelope ${introOpen ? "is-open" : "is-gone"}`}>
        <div className="envelope__paper">
          <GeometricRosette className="envelope__rosette envelope__rosette--one" />
          <GeometricRosette className="envelope__rosette envelope__rosette--two" />
          <p className="arabic envelope__bismillah" lang="ar" dir="rtl">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>
          {/* <p className="eyebrow">Together with our families</p> */}
          <div className="seal"><span>A</span><i>&</i><span>S</span></div>
          <h1>You’re invited</h1>
          <p>to the blessed Nikkah celebration</p>
          <button type="button" onClick={() => setIntroOpen(false)}>
            Open invitation <span>→</span>
          </button>
        </div>
      </div>

      <section className="hero">
        <div className="hero__geometry" aria-hidden="true">
          <GeometricRosette className="hero__rosette hero__rosette--one" />
          <GeometricRosette className="hero__rosette hero__rosette--two" />
        </div>
        <Flower className="flower--left" />
        <Flower className="flower--right" />
        <nav aria-label="Wedding navigation">
          <a href="#story">Our story</a>
          <a href="#details">The day</a>
          <div className="nav-monogram">A <i>&</i> S</div>
          <a href="#venue">Venue</a>
          <a href="#rsvp">Celebrate</a>
        </nav>

        <div className="hero__content">
          <p className="arabic hero__bismillah" lang="ar" dir="rtl">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>
          {/* <div className="nikah-mark"><span /> Nikkah <span /></div> */}
          <p className="eyebrow">With joyful hearts, we invite you to celebrate our Nikkah</p>
          <h1>
            <span>{names.groom}<small>Son of Arif Parachalil &amp; Rasiya Arif</small></span>
            <i>&</i>
            <span>{names.bride}<small>Daughter of Basheer Poyil &amp; Sareena Basheer</small></span>
          </h1>
          <div className="date-lockup" aria-label="Sunday, January 10, 2027">
            <span>January</span>
            <strong>10</strong>
            <span>Sunday<br />2027</span>
          </div>
          <p className="hero__note">
            Two souls, united by His beautiful decree.
          </p>
          <a className="scroll-cue" href="#story" aria-label="Scroll to our story">
            <span>Discover our day</span>
            <b>↓</b>
          </a>
        </div>
      </section>

      <section className="story section" id="story">
        <div className="story__photo">
          <img
            className="childhood-photo"
            src={childhoodPhoto}
            alt="Muhammed Ashfaq and Fathima Shahana together as children"
          />
          <span className="tape tape--top" />
          <span className="tape tape--bottom" />
          <p className="handwritten">from little moments<br />to a lifetime together</p>
        </div>
        <div className="story__copy">
          <p className="eyebrow">A story written in the stars</p>
          <h2>Once upon a time,<br />before we even knew…</h2>
          <div className="small-flourish">✦</div>
          <p>
            Two childhoods, two stories, and a path that would one day become
            one. Now, surrounded by the people who made us who we are, we’re
            stepping into our favourite chapter yet.
          </p>
          <p className="signature">{names.groom} & {names.bride}</p>
        </div>
      </section>

      <section className="dua section" aria-labelledby="dua-title">
        <GeometricRosette className="dua__rosette dua__rosette--left" />
        <GeometricRosette className="dua__rosette dua__rosette--right" />
        <div className="dua__inner">
          <p className="eyebrow">A prayer for the couple</p>
          <p className="arabic dua__arabic" id="dua-title" lang="ar" dir="rtl">
            بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ
            <br />
            وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <span className="dua__ornament" aria-hidden="true">◆</span>
          <p className="dua__translation">
            May Allah bless you, shower His blessings upon you,
            <br />and unite you both in goodness.
          </p>
        </div>
      </section>

      <section className="details section" id="details">
        <div className="details__heading">
          <p className="eyebrow">The Nikkah · Save the date</p>
          <h2>Our blessed beginning</h2>
        </div>
        <div className="date-card">
          <span className="date-card__month">January</span>
          <strong>10</strong>
          <p>Sunday, 10 January 2027</p>
          <div className="date-card__line" />
          <p>We can’t wait to celebrate with you</p>
        </div>
        <div className="countdown" aria-label="Countdown to the wedding">
          {timeRemaining ? (
            <>
              <p>Until our wedding day</p>
              <div className="countdown__grid">
                {Object.entries(timeRemaining).map(([label, value]) => (
                  <div className="countdown__item" key={label}>
                    <strong>{String(value).padStart(2, "0")}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="countdown__arrived">Our wedding day · 10 January 2027</p>
          )}
        </div>
      </section>

      <section className="venue section" id="venue">
        <div className="venue__map">
          <iframe
            title="Map showing the groom’s residence"
            src={venueMapUrl + "&output=embed"}
            loading="lazy"
            allowFullScreen
          />
        </div>
        <div className="venue__copy">
          <p className="eyebrow">Nikkah venue</p>
          <h2>At the groom’s residence</h2>
          <div className="venue__landmark">
            <span>Nearby landmark</span>
            Kammanathaza Masjid
          </div>
          <div className="coming-soon">
            <a href={venueMapUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="celebrate section" id="rsvp">
        <p className="eyebrow">Mark your calendar</p>
        <h2>Eat, dance, laugh<br />& celebrate with us</h2>
        <p>Your presence will make our day even more meaningful.</p>
        <div className="couple-names">
          <span>{names.groom}</span>
          <i>&</i>
          <span>{names.bride}</span>
        </div>
        <div className="final-date">10 · 01 · 2027</div>
        <ShareInvitation />
      </section>

      <footer>
        <span>Made with du’a & love</span>
        <div>A <i>&</i> S</div>
        <span>See you there</span>
      </footer>
    </main>
  );
}

export default App;
