import { ArrowUp } from "lucide-react";
import { footer } from "../../data/portfolio";

const YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-ink">
            © {YEAR} {footer.name}
          </p>
          <p>{footer.note}</p>
        </div>
        <a
          href="#home"
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-md border border-line px-4 py-2 font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:self-auto"
        >
          <ArrowUp size={16} aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}

export default Footer;
