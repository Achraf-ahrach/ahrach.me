import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.description,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className={`case ${study.slug}-case`}>
      <header>
        <div className="wrap">
          <div>
            <h1>{study.title}</h1>
            <p className="lead">{study.lead}</p>
            <div className="actions">
              {study.links.map((link, i) => (
                <a key={link.href} className={i ? "button ghost" : "button light"} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className={study.images.length > 1 ? "stacked" : "phones"}>
            {study.slug === "yobarber" && <span className="pole" aria-hidden="true" />}
            {study.images.map((image) => (
              <Image key={image.src} {...image} alt={image.alt} sizes="(max-width: 800px) 92vw, 620px" preload />
            ))}
          </div>
        </div>
      </header>

      <div className="wrap">
        <dl className="facts">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        {study.sections.map((section) => (
          <section key={section.title} data-reveal>
            <h2>{section.title}</h2>
            <div>
              {section.text && <p className="lead">{section.text}</p>}
              {section.points?.map((point) => (
                <div key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
        <p className="next">
          Next: <Link href={`/work/${next.slug}`}>{next.title}</Link>
        </p>
      </div>
    </article>
  );
}
