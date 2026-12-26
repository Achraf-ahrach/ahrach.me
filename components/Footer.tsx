import { site } from "@/lib/site";
import { Arcade, Chess } from "./Building";

export default function Footer() {
  return (
    <footer className="footer">
      <Arcade id="arcade-footer" />
      <div className="plaza">
        <div className="wrap">
          <Chess side="black" pieces={["rook", "king", "pawn", "pawn"]} />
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
      </div>
    </footer>
  );
}
