import { Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="relative mt-8 md:mt-12 w-full">
      <div className="border-t border-border-default bg-surface px-4 sm:px-6 md:px-12 py-5 md:py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="text-text-muted font-semibold text-xs sm:text-[13px]">
              © 2026 TempoNexus • Ashmit
            </p>
            <a
              href="mailto:ashmitsahu@gmail.com"
              className="inline-flex items-center gap-1.5 text-text-soft text-xs sm:text-[13px] hover:text-brand transition-colors"
            >
              <Mail className="size-3.5" />
              <span>ashmitsahu@gmail.com</span>
            </a>
          </div>

          <p className="text-text-soft text-xs sm:text-[13px]">
            Crafted by Ashmit for calmer, distraction-free workdays.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
