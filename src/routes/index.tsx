import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactSection, DecorativeTerminal, Eyebrow, FAQ, pageMeta, SectionTitle, ServiceSummary, Steps, StudioProofPoints } from "@/components/marketing";
import { liveProjects } from "@/lib/noveltiq";
import { CinematicBackdrop, CinematicMotion, CinematicProjectReel, HeroPointer, StudioStats, TechnologyStack } from "@/components/cinematic";

const OG_IMAGE = "https://pixel-perfect-capture-7641.lovable.app/og-image.jpg";

export const Route = createFileRoute("/")({
  head: () => { const base = pageMeta("Software, built with intention", "Noveltiq builds websites, custom software and cloud systems for ambitious businesses worldwide, remote-first since 2023."); return { meta: [...base.meta, { property: "og:image", content: OG_IMAGE }, { name: "twitter:image", content: OG_IMAGE }] }; },
  component: HomePage,
});

function HomePage() {
  return <main>
    <CinematicMotion />
    <section className="hero-film relative overflow-hidden border-b border-border">
      <CinematicBackdrop /><HeroPointer />
      <div className="hero-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/15" />
      <div className="shell relative flex flex-col justify-between gap-16 pb-8">
        <div className="fade-up max-w-4xl">
          <p className="eyebrow mb-7 flex items-center gap-3"><span className="signal-pulse size-1.5 shrink-0 rounded-full bg-primary" />Independent software engineering studio</p>
          <h1 className="text-foreground">Software, built<br />with <span className="text-primary">intention.</span></h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-foreground/70 md:text-lg">Thoughtful design. Serious engineering.<br />Websites, software and cloud systems built for your next chapter.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild className="magnetic h-12 rounded-md px-6"><a href="/#contact">Start a project <ArrowUpRight /></a></Button>
            <Button asChild variant="outline" className="magnetic h-12 rounded-md border-foreground/20 bg-background/20 px-6 backdrop-blur-md"><Link to="/work">Explore our work <ArrowRight /></Link></Button>
          </div>
        </div>
        <div className="grid gap-6 border-t border-foreground/15 pt-6 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="hero-selected-label">Selected client work</p><div className="mt-4 flex flex-wrap gap-x-7 gap-y-4">{liveProjects.slice(0, 3).map((project) => <Link key={project.slug} to="/work/$slug" params={{ slug: project.slug }} className="hero-selected group"><img src={project.image} alt={`${project.name} website preview`} width={76} height={50} /><span className="hero-selected-title">{project.name}<ArrowUpRight className="ml-1 inline size-3 text-primary" /></span></Link>)}</div></div>
          <p className="font-mono text-[10px] leading-6 text-muted-foreground">REMOTE-FIRST · WORLDWIDE<br /><span className="text-foreground/80">Web / Software / Cloud</span></p>
        </div>
      </div>
    </section>
    <StudioStats />
    <section className="py-20 md:py-28"><div className="shell"><SectionTitle label="01 / What we build" title="The right work, done well." action={<Link to="/services" className="text-sm text-primary hover:text-foreground">Explore all services <MoveUpRight className="ml-1 inline size-4"/></Link>}/><ServiceSummary /></div></section>
    <section className="border-y border-border bg-card/30 py-20 md:py-28"><div className="shell"><SectionTitle label="02 / How we work" title="Good work has a process."/><Steps /></div></section>
    <section className="py-20 md:py-28"><div className="shell grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center"><div><Eyebrow>03 / One team. Real accountability.</Eyebrow><h2 className="max-w-xl text-4xl font-semibold leading-tight text-foreground md:text-5xl">No handoffs.<br/>No lost-in-translation.</h2><p className="mt-6 max-w-lg leading-7 text-muted-foreground">The team that scopes your project is the team that builds it. You get direct access to the people doing the work, thoughtful decisions and work that makes it out the door.</p><div className="mt-9 grid gap-5 sm:grid-cols-3">{[["01", "Built to ship", "The finish line stays in view."], ["02", "One team", "One accountable team, start to finish."], ["03", "Room to grow", "A solid foundation for what's next."]].map(([num, title, text])=><div key={num} className="border-t border-border pt-4"><span className="font-mono text-xs text-primary">{num}</span><h3 className="mt-3 text-sm font-medium text-foreground">{title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{text}</p></div>)}</div></div><DecorativeTerminal /></div></section>
    <CinematicProjectReel />
    <TechnologyStack />
    <section className="py-20 md:py-28"><div className="shell"><SectionTitle label="04 / Studio at a glance" title="A focused team, built around the work."/><StudioProofPoints /></div></section>
    <section className="border-t border-border bg-card/20 py-20 md:py-28"><div className="shell"><SectionTitle label="05 / A few questions" title="Before we get started."/><FAQ /></div></section>
    <section className="py-20 md:py-28"><div className="shell"><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><Eyebrow>06 / Live work</Eyebrow><h2 className="text-3xl font-semibold text-foreground md:text-4xl">Recently launched.</h2><p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">Real websites for real clients. Open any project to preview it right here.</p></div><Link to="/work" className="text-sm text-primary">All work <ArrowRight className="ml-1 inline size-4"/></Link></div><div className="grid gap-4 md:grid-cols-3">{liveProjects.map((project, i)=><Link key={project.slug} to="/work/$slug" params={{slug:project.slug}} className="project-reveal group overflow-hidden border border-border bg-background transition-colors hover:border-primary/50"><div className="relative aspect-[1.5] overflow-hidden border-b border-border bg-card"><img src={project.image} alt={`${project.name} website`} width={1500} height={1000} loading="lazy" className="size-full object-cover object-top opacity-90 transition duration-700 group-hover:scale-[1.045] group-hover:opacity-100"/><span className="absolute left-3 top-3 flex items-center gap-2 border border-border bg-background/90 px-2 py-1 font-mono text-[10px] text-primary"><span className="signal-pulse size-1.5 rounded-full bg-primary"/>LIVE</span><span className="absolute inset-x-0 bottom-0 translate-y-full bg-background/90 px-4 py-2.5 font-mono text-[10px] uppercase text-foreground transition-transform duration-500 group-hover:translate-y-0">Preview project →</span></div><div className="p-5"><p className="font-mono text-[10px] text-primary">PROJECT / 0{i+1} · {project.type}</p><h3 className="mt-4 font-medium text-foreground">{project.name}<MoveUpRight className="ml-1 inline size-4 text-primary"/></h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{project.text}</p></div></Link>)}</div></div></section>
    <section className="border-y border-border bg-card/30 py-16"><div className="shell grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center"><div><Eyebrow>07 / build.log</Eyebrow><h2 className="text-2xl font-semibold text-foreground">Notes from the work.</h2><Link to="/log" className="mt-4 inline-block text-sm text-primary">All updates <ArrowRight className="ml-1 inline size-4"/></Link></div><p className="max-w-xl text-sm leading-7 text-muted-foreground">Small observations on shipping useful software, thoughtful collaboration and the decisions that make good work last.</p></div></section>
    <ContactSection />
  </main>;
}