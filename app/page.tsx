import Image from "next/image";
import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import { experience, projects, skills, systems } from "@/lib/content";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
  sameAs: [site.github, site.linkedin],
  knowsAbout: skills.flatMap((group) => group.items),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero">
        <HeroBackdrop />
        <div className="wrap">
          <div className="intro">
            <h1>{site.name}</h1>
            <p className="lead">
              Full-stack developer in Paris, France. I build web and mobile products, from the
              database to the screen.
            </p>
            <div className="actions">
              <a className="button light" href="#work">
                See my work
              </a>
              <a className="button ghost" href={site.cv} download>
                Download CV
              </a>
            </div>
          </div>
          <div className="figure">
            <Image
              className="portrait"
              src="/images/portrait.webp"
              alt="Achraf Ahrach, arms crossed, in glasses and a white shirt"
              width={738}
              height={662}
              sizes="(max-width: 800px) 92vw, 640px"
              preload
            />
          </div>
        </div>
      </section>

      <section className="yobarber" id="work">
        <div className="wrap">
          <div data-reveal>
            <h2>
              <Image src="/images/work/yobarber-icon.webp" alt="" width={72} height={72} />
              YoBarber
            </h2>
            <p className="lead">
              A live queue and booking platform for barbershops. Clients follow their place in line
              from their phone, and barbers run the whole day from one screen.
            </p>
            <p>
              On Android and the web, in English, French and Arabic. The iOS app is coming soon.
            </p>
            <div className="actions">
              <Link className="button light" href="/work/yobarber">
                Read the case study
              </Link>
              <a className="button ghost" href="https://yobarber.app">
                Visit yobarber.app
              </a>
            </div>
          </div>
          <div className="phones">
            <span className="pole" aria-hidden="true" />
            <Image
              src="/images/work/yobarber-phones.webp"
              alt="Three YoBarber screens: sign in, the barber's daily queue, and analytics"
              width={1148}
              height={1125}
              sizes="(max-width: 800px) 92vw, 620px"
            />
          </div>
        </div>
      </section>

      <section className="lab">
        <div className="wrap">
          <Link
            href="/work/um6p-corelab"
            className="shot"
            data-reveal
            tabIndex={-1}
            aria-hidden="true"
          >
            <Image
              src="/images/work/u-reserve.webp"
              alt=""
              width={1600}
              height={909}
              sizes="(max-width: 800px) 92vw, 680px"
            />
          </Link>
          <div data-reveal>
            <h2>Lab platforms at UM6P</h2>
            <p>
              Six months at CORELAB, working on the frontend and backend of the university&apos;s
              internal tools.
            </p>
            <dl>
              <dt>LIMS</dt>
              <dd>Sample tracking and lab workflows</dd>
              <dt>U-Reserve</dt>
              <dd>Booking of shared research resources</dd>
              <dt>HSE</dt>
              <dd>Health, safety and environment</dd>
            </dl>
            <Link className="button" href="/work/um6p-corelab">
              Read the case study
            </Link>
          </div>
        </div>
      </section>

      <section className="more">
        <div className="wrap">
          <h2>More projects</h2>
          <ul className="projects">
            {projects.map((project) => (
              <li key={project.title} data-reveal>
                <a href={project.link.href}>
                  <span className="shot">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      width={project.width}
                      height={project.height}
                      sizes="(max-width: 700px) 92vw, 600px"
                    />
                  </span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <span className="go">{project.link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <h2>Also built</h2>
          <ul className="systems">
            {systems.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.href ? <a href={item.href}>{item.title}</a> : item.title}</h3>
                <p>{item.summary}</p>
                {item.stack && <p className="stack">{item.stack}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <ol>
            {experience.map((item) => (
              <li key={item.title} data-reveal>
                <p className="period">{item.period}</p>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.role}</p>
                </div>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="wrap">
          <h2>What I work with</h2>
          <div className="groups">
            {skills.map((group) => (
              <div key={group.title} data-reveal>
                <h3>{group.title}</h3>
                <p>{group.text}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap">
          <div data-reveal>
            <h2>Have a project in mind?</h2>
            <p className="lead">Tell me what you need to build. I will reply to you shortly.</p>
            <address>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phone.href}>{site.phone.label}</a>
              <span>{site.city}</span>
            </address>
          </div>
          <form data-reveal action={site.formAction} method="POST">
            <label>
              Name
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label className="wide">
              Subject
              <input type="text" name="subject" />
            </label>
            <label className="wide">
              Message
              <textarea name="message" rows={5} required />
            </label>
            {/* Honeypot: people never see it, bots fill it in. */}
            <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
            <input type="hidden" name="_redirect" value={`${site.url}/thank-you`} />
            <button type="submit" className="button">
              Send message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
