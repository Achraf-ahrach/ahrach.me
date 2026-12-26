import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
          <li>
            <a href={site.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={`mailto:${site.email}`}>Email</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
