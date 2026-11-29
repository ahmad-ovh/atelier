import { Menu } from "../ui/icons";
import { Sheet, SheetClose } from "../ui/dialog";
import { Button } from "../ui/button";
import { cn, useSite } from "../core";

export const labels = {
  en: { menu: "Menu", sections: "Sections", close: "Close", skip: "Skip to content", top: "Back to top", set: "Set in", now: "now" },
  ar: { menu: "القائمة", sections: "أقسام الصفحة", close: "إغلاق", skip: "انتقل إلى المحتوى", top: "العودة إلى الأعلى", set: "الخط:", now: "الآن" },
};
export const useLabels = () => labels[useSite().lang];

/** nav-bar: name at inline-start, links at inline-end; on phones the links move into a sheet. */
export function NavBar() {
  const { name, nav } = useSite();
  const t = useLabels();
  const links = nav.links.map((l) => (
    <li key={l.href}><a href={l.href} className="meta text-ink no-underline hover:underline">{l.label}</a></li>
  ));
  return (
    <header className={cn("z-40 border-b border-line bg-ground", nav.sticky && "sticky top-0")}>
      <div className="page flex items-baseline justify-between gap-s4 py-s3">
        <a href="#top" className="display text-step-1 no-underline">{name}</a>
        <nav aria-label={t.sections}>
          <ul className="hidden flex-wrap gap-x-s4 gap-y-1 md:flex">{links}</ul>
          <div className="md:hidden">
            <Sheet title={t.sections} trigger={<Button variant="line"><Menu aria-hidden />{t.menu}</Button>}>
              <ul className="mt-s4 grid gap-s3">
                {nav.links.map((l) => (
                  <li key={l.href}><SheetClose asChild><a href={l.href} className="display text-step-3 no-underline">{l.label}</a></SheetClose></li>
                ))}
              </ul>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}

/** nav-rail: a sticky index column at inline-start on wide screens; a plain block on phones. */
export function NavRail() {
  const { name, nav } = useSite();
  const t = useLabels();
  return (
    <header className="border-b border-line bg-surface lg:border-b-0 lg:border-e">
      <div className="flex flex-col gap-s2 px-gutter py-s4 lg:sticky lg:top-0 lg:h-screen lg:gap-s3 lg:py-s5 lg:pe-s4">
        <a href="#top" className="display text-step-2 leading-[1.1] no-underline">{name}</a>
        {nav.role && <p className="text-step--1 text-ink-soft">{nav.role}</p>}
        <nav aria-label={t.sections} className="lg:mt-s5">
          <ul className="flex flex-wrap gap-x-s4 gap-y-1 lg:flex-col lg:gap-s2">
            {nav.links.map((l) => (
              <li key={l.href}><a href={l.href} className="meta text-ink no-underline hover:underline lg:text-step-0">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        {nav.contact && <p className="meta mt-s2 [overflow-wrap:anywhere] lg:mt-auto"><a href={nav.contact.href}><bdi>{nav.contact.label}</bdi></a></p>}
      </div>
    </header>
  );
}
