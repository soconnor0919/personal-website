import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Coffee,
  Mail,
  CalendarDays,
  Camera,
} from "lucide-react";
import { BrandMark } from "~/components/BrandMark";
import { Postcards } from "~/components/Postcards";
import { getBlogPosts } from "~/lib/posts";

const work = [
  {
    name: "Racetix",
    brand: "racetix",
    description: "Selling race tickets and scanning them at the gate.",
    href: "/projects/racetix",
  },
  {
    name: "HRIStudio",
    brand: "hristudio",
    description: "A way to run and record human–robot studies.",
    href: "/projects#hristudio",
  },
  {
    name: "beenvoice",
    brand: "beenvoice",
    description: "Tracking time and sending invoices for freelance work.",
    href: "/projects#beenvoice",
  },
  {
    name: "Puter",
    brand: "puter",
    description: "Live process and performance data for macOS.",
    href: "/projects#puter",
  },
];

const outside = [
  {
    icon: Coffee,
    href: "/coffee",
    title: "Coffee map",
    body: "The cafés I’ve visited around Lewisburg and Boston.",
  },
  {
    icon: Camera,
    href: "/travel",
    title: "Travel photos",
    body: "Formula One weekends, conferences and a summer in Europe.",
  },
  {
    icon: CalendarDays,
    href: "/october",
    title: "October 2019",
    body: "A little corner of the internet where it’s still October.",
  },
];

export default async function HomePage() {
  const posts = await getBlogPosts();
  return (
    <div className="postcard-home">
      <div className="welcome">
        <div className="introduction">
          <h1>
            Hi, I’m{" "}
            <em>
              Sean
              <svg
                viewBox="0 0 204 18"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 16C42 1 149 -4 202 9C145 3 73 6 2 16Z"
                  fill="currentColor"
                />
              </svg>
            </em>
            .
          </h1>
          <p>
            I’m a software engineer at{" "}
            <Link href="/experience#professional-experience">Kibu</Link>. I also
            run <a href="https://hadlock.tech">Hadlock Technologies</a> and study
            computer engineering at{" "}
            <a href="/experience#education">Boston University</a>.
          </p>
          <p>
            I got my start writing software for race day at Riverhead Raceway.
            At Bucknell, I built tools to study how people interact with robots.
          </p>
          <nav aria-label="Get in touch" className="correspondence">
            <a href="mailto:sean@soconnor.dev">
              <Mail aria-hidden="true" size={17} /> Email
            </a>
            <a href="https://github.com/soconnor0919">
              GitHub <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a href="https://linkedin.com/in/bu-soconnor">
              LinkedIn <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </nav>
        </div>
        <Postcards />
      </div>
      <div className="home-columns">
        <section id="work">
          <div className="index-head">
            <h2>Selected work</h2>
            <Link href="/projects">
              All projects <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          {work.map((item) => (
            <Link
              key={item.brand}
              className="index-item work-item"
              href={item.href}
            >
              <BrandMark brand={item.brand} />
              <span>
                <strong>{item.name}</strong>
                <span>{item.description}</span>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </section>
        <section id="writing">
          <div className="index-head">
            <h2>Writing</h2>
            <Link href="/blog">
              All writing <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          {posts.slice(0, 4).map((post) => (
            <Link
              key={post.slug}
              className="index-item writing-item"
              href={`/blog/${post.slug}`}
            >
              <span>
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
                <strong>{post.title}</strong>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </section>
      </div>
      <section id="about" className="pastimes">
        <h2>Outside work</h2>
        <div>
          {outside.map(({ icon: Icon, href, title, body }) => (
            <Link key={href} className="pastime" href={href}>
              <Icon aria-hidden="true" size={26} strokeWidth={1.6} />
              <strong>
                {title} <ArrowUpRight aria-hidden="true" size={16} />
              </strong>
              <span>{body}</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="home-notes">
        <section id="research">
          <h2>Research</h2>
          <p>
            At Bucknell, I built{" "}
            <Link href="/projects#hristudio">HRIStudio</Link> so researchers
            could control a robot behind the scenes and record what happened.
            That work became my honors thesis and{" "}
            <Link href="/publications">two IEEE RO-MAN papers</Link>.
          </p>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          <p>
            I taught and tutored at Bucknell and led the electrical and
            mechanical work on our Chem-E-Car team. Read about{" "}
            <Link href="/experience">my work and education</Link> or open my{" "}
            <Link href="/cv">résumé and CV</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
