import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/lib/noveltiq";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="site-header sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="nav-surface mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-5 rounded-lg border border-border/70 bg-background/90 px-4 backdrop-blur-2xl sm:px-5">
        <Link to="/" className="group flex shrink-0 items-center gap-3 text-foreground" aria-label="Noveltiq home">
          <span className="nav-brand flex size-10 items-center justify-center rounded-md border border-primary/30 bg-accent font-mono text-xl font-medium text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">n.</span>
          <span className="text-xl font-semibold">noveltiq<span className="text-primary">.</span></span>
        </Link>

        <nav className="hidden h-11 items-center gap-1 rounded-md border border-border/50 bg-secondary/40 p-1 lg:flex" aria-label="Main navigation">
          {navLinks.map(([label, href]) => (
            <Button key={href} variant="ghost" asChild className="nav-link h-9 gap-2 rounded-sm px-4 text-[13px] text-muted-foreground hover:bg-secondary hover:text-foreground">
              <Link to={href} activeProps={{ className: "nav-link-active" }}>
                <span className="nav-dot size-1 rounded-full bg-primary" aria-hidden="true" />{label}
              </Link>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild className="group hidden h-11 rounded-md pl-4 pr-1.5 sm:inline-flex">
            <a href="/#contact">Start a project<span className="ml-2 flex size-8 items-center justify-center rounded-sm border border-primary-foreground/20 transition-transform group-hover:translate-x-0.5"><ArrowUpRight /></span></a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11 rounded-md border-border bg-secondary/50 lg:hidden" aria-label="Open navigation"><Menu /></Button>
            </SheetTrigger>
            <SheetContent className="nav-drawer flex h-[100dvh] w-full max-w-[420px] flex-col overflow-y-auto border-border bg-background px-6 pb-8 pt-8 sm:max-w-[420px] [&>button]:right-6 [&>button]:top-8 [&>button]:p-2">
              <SheetTitle className="flex items-center gap-3 text-xl"><span className="flex size-9 items-center justify-center rounded-md border border-primary/30 bg-accent font-mono text-primary">n.</span>noveltiq<span className="-ml-3 text-primary">.</span></SheetTitle>
              <SheetDescription className="sr-only">Noveltiq site navigation</SheetDescription>
              <p className="mt-9 border-b border-border pb-4 font-mono text-[10px] uppercase text-muted-foreground">Explore Noveltiq</p>
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navLinks.map(([label, href], index) => (
                  <SheetClose asChild key={href}>
                    <Button asChild variant="ghost" className="nav-mobile-link group h-auto justify-between rounded-none border-b border-border px-0 py-5 text-2xl text-muted-foreground hover:bg-transparent hover:text-foreground">
                      <Link to={href} activeProps={{ className: "nav-mobile-active" }}><span className="flex items-center gap-5"><span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span>{label}</span><ArrowUpRight className="text-primary opacity-0 transition-opacity group-hover:opacity-100" /></Link>
                    </Button>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto pt-8">
                <SheetClose asChild><Button asChild className="h-12 w-full justify-between rounded-md px-4"><a href="/#contact">Start a project<ArrowUpRight /></a></Button></SheetClose>
                <p className="mt-5 text-sm text-muted-foreground">Software, built with intention.</p>
                <p className="mt-2 font-mono text-[10px] text-muted-foreground">Remote-first · Since 2023</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}