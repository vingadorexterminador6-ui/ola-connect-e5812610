import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Bell, ChevronRight, Command, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import type { NavigationItem } from "@/types/academy";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label="INFO MASTER, página inicial">
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl border border-primary/35 bg-primary/15 text-sm font-extrabold tracking-tight text-primary-foreground shadow-[0_0_26px_-9px_var(--primary-glow)]">
        <span className="absolute inset-0 bg-brand-gradient opacity-70" />
        <span className="relative">IM</span>
      </span>
      {!compact && <span className="leading-tight"><span className="block font-display text-sm font-bold tracking-[0.18em] text-foreground">INFO MASTER</span><span className="mt-1 block text-[10px] tracking-[0.19em] text-muted-foreground">ACADEMIA DIGITAL</span></span>}
    </Link>
  );
}

export function DemoBadge({ className = "" }: { className?: string }) {
  return <span className={`inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-cyan ${className}`}><span className="size-1.5 rounded-full bg-cyan shadow-[0_0_10px_var(--cyan)]" />Demonstração</span>;
}

export function Eyebrow({ children, icon: Icon }: { children: ReactNode; icon?: typeof Command }) {
  return <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-glow">{Icon && <Icon className="size-3.5" />}{children}</div>;
}

export function SectionTitle({ eyebrow, title, description, centered = false }: { eyebrow?: string; title: string; description?: string; centered?: boolean }) {
  return <div className={`mb-8 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>{description && <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>}</div>;
}

export function Pill({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "cyan" | "amber" | "green" | "muted" }) {
  const tones = {
    blue: "border-primary/25 bg-primary/10 text-primary-glow",
    cyan: "border-cyan/25 bg-cyan/10 text-cyan",
    amber: "border-warning/25 bg-warning/10 text-warning",
    green: "border-success/25 bg-success/10 text-success",
    muted: "border-border bg-muted text-muted-foreground",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${tones[tone]}`}>{children}</span>;
}

export function StatCard({ label, value, note, icon: Icon, trend, delay = 0 }: { label: string; value: string; note: string; icon: typeof Bell; trend?: "up" | "down"; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay }} className="glass-panel rounded-2xl p-4 sm:p-5">
    <div className="flex items-start justify-between gap-3"><span className="grid size-10 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary-glow"><Icon className="size-4" /></span>{trend && <span className="flex items-center gap-1 text-[10px] text-success">{trend === "up" ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}Exemplo</span>}</div>
    <div className="mt-5 text-2xl font-bold tracking-tight text-foreground">{value}</div><div className="mt-1 text-xs font-medium text-foreground/80">{label}</div><div className="mt-2 text-[11px] text-muted-foreground">{note}</div>
  </motion.div>;
}

export function ProgressLine({ value, label, detail }: { value: number; label?: string; detail?: string }) {
  return <div>{(label || detail) && <div className="mb-2 flex items-center justify-between gap-3 text-xs"><span className="text-muted-foreground">{label}</span><span className="font-semibold text-foreground">{detail ?? `${value}%`}</span></div>}<div className="h-2 overflow-hidden rounded-full bg-muted"><motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.75, ease: "easeOut" }} className="h-full rounded-full bg-brand-gradient shadow-[0_0_12px_-3px_var(--primary-glow)]" /></div></div>;
}

export function Surface({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`glass-panel rounded-2xl ${className}`}>{children}</div>;
}

export function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["Início", "#inicio"], ["Academia", "#academia"], ["Cursos", "#cursos"], ["Planos", "#planos"], ["Contactos", "#contactos"]];
  return <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl"><div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8"><Brand /><nav className="hidden items-center gap-7 lg:flex">{links.map(([label, href]) => <a key={href} href={href} className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">{label}</a>)}</nav><div className="hidden items-center gap-3 sm:flex"><Link to="/estudante" className="rounded-xl px-4 py-2 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground">Entrar</Link><Link to="/estudante" className="rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-glow">Começar agora <ChevronRight className="ml-1 inline size-3.5" /></Link></div><button onClick={() => setMenuOpen((open) => !open)} className="grid size-10 place-items-center rounded-xl border border-border text-foreground sm:hidden" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}</button></div>{menuOpen && <div className="border-t border-border bg-background/95 px-5 py-4 sm:hidden"><nav className="grid gap-1">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted">{label}</a>)}<Link to="/estudante" onClick={() => setMenuOpen(false)} className="mt-2 rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground">Entrar no portal</Link></nav></div>}</header>;
}

export function PublicFooter() {
  return <footer id="contactos" className="border-t border-border bg-background-secondary/70"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]"><div><Brand /><p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">Conhecimento aplicado, formação com propósito e um caminho claro para o teu próximo passo.</p><div className="mt-5"><DemoBadge /></div></div><div><p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">Explorar</p><div className="mt-4 grid gap-3 text-sm text-muted-foreground"><a href="#academia" className="hover:text-foreground">A Academia</a><a href="#cursos" className="hover:text-foreground">Cursos</a><a href="#planos" className="hover:text-foreground">Planos</a></div></div><div><p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">Acesso demonstrativo</p><div className="mt-4 grid gap-3 text-sm text-muted-foreground"><Link to="/estudante" className="hover:text-foreground">Portal do estudante</Link><Link to="/sala-aula" className="hover:text-foreground">Sala de aula</Link><Link to="/admin" className="hover:text-foreground">ADMIN MASTER</Link></div></div></div><div className="border-t border-border px-5 py-4 text-center text-[11px] text-muted-foreground">© 2026 INFO MASTER · Academia Digital · Conteúdo de demonstração</div></footer>;
}

export function AppLinkButton({ to, children, variant = "primary" }: { to: "/" | "/estudante" | "/sala-aula" | "/admin"; children: ReactNode; variant?: "primary" | "outline" }) {
  return <Link to={to} className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${variant === "primary" ? "bg-primary text-primary-foreground shadow-glow hover:bg-primary-glow" : "border border-border bg-background/60 text-foreground hover:border-primary/40 hover:bg-primary/10"}`}>{children}</Link>;
}

export function WorkspaceShell<T extends string>({ brandLabel, title, description, navigation, active, onSelect, children, accent = "blue" }: { brandLabel: string; title: string; description: string; navigation: NavigationItem<T>[]; active: T; onSelect: (id: T) => void; children: ReactNode; accent?: "blue" | "cyan" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const accentClass = accent === "cyan" ? "text-cyan" : "text-primary-glow";
  return <div className="min-h-screen bg-background bg-hero text-foreground">
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col border-r border-border bg-background-secondary/80 px-4 py-5 backdrop-blur-2xl xl:flex">
      <div className="px-2"><Brand /></div><div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-3"><span className={`grid size-9 place-items-center rounded-xl bg-primary/10 ${accentClass}`}><Command className="size-4" /></span><div><div className="text-xs font-semibold text-foreground">{brandLabel}</div><div className="mt-1 text-[10px] text-muted-foreground">Ambiente de demonstração</div></div></div>
      <nav className="mt-7 flex-1 space-y-1 overflow-y-auto pr-1">{navigation.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => onSelect(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${active === id ? "border border-primary/20 bg-primary/12 text-foreground shadow-[inset_0_0_20px_-15px_var(--primary-glow)]" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}><Icon className={`size-4 ${active === id ? accentClass : ""}`} />{label}{active === id && <span className="ml-auto size-1.5 rounded-full bg-primary-glow" />}</button>)}</nav>
      <div className="mt-4 rounded-xl border border-cyan/15 bg-cyan/5 p-3"><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-cyan">Pré-visualização</p><p className="mt-1.5 text-[10px] leading-4 text-muted-foreground">Os dados apresentados não são registos reais.</p></div>
      <Link to="/" className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"><ChevronRight className="size-3.5 rotate-180" />Voltar à página inicial</Link>
    </aside>
    <div className="xl:pl-[252px]"><header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl"><div className="flex h-[72px] items-center justify-between gap-4 px-4 sm:px-7"><div className="flex min-w-0 items-center gap-3"><button className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-card text-foreground xl:hidden" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Fechar navegação" : "Abrir navegação"}>{mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}</button><div className="min-w-0"><p className="truncate text-xs font-semibold text-foreground">{title}</p><p className="mt-1 truncate text-[10px] text-muted-foreground">{description}</p></div></div><div className="flex shrink-0 items-center gap-2 sm:gap-4"><DemoBadge className="hidden sm:inline-flex" /><button aria-label="Notificações" onClick={() => onSelect(("notifications" in Object.fromEntries(navigation.map((n) => [n.id, true])) ? "notifications" : active) as T)} className="relative grid size-9 place-items-center rounded-xl border border-border bg-card/70 text-muted-foreground hover:text-foreground"><Bell className="size-4" /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-cyan" /></button><div className="hidden h-8 w-px bg-border sm:block" /><div className="grid size-9 place-items-center rounded-full border border-primary/25 bg-primary/10 text-[10px] font-bold text-primary-glow">IM</div></div></div></header>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-background/95 p-4 backdrop-blur-xl xl:hidden"><div className="mb-6 flex items-center justify-between"><Brand /><button onClick={() => setMobileOpen(false)} aria-label="Fechar menu" className="grid size-10 place-items-center rounded-xl border border-border"><X className="size-4" /></button></div><nav className="grid grid-cols-2 gap-2">{navigation.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => { onSelect(id); setMobileOpen(false); }} className={`flex min-h-14 items-center gap-2 rounded-xl border px-3 text-left text-xs ${active === id ? "border-primary/30 bg-primary/10 text-foreground" : "border-border bg-card/70 text-muted-foreground"}`}><Icon className="size-4 shrink-0" />{label}</button>)}</nav><Link to="/" className="mt-5 flex items-center gap-2 text-sm text-muted-foreground"><ChevronRight className="size-4 rotate-180" />Voltar ao início</Link></div>}
      <main className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-border bg-background/95 px-2 pb-[max(env(safe-area-inset-bottom),0.35rem)] pt-2 backdrop-blur-xl xl:hidden">{navigation.slice(0, 5).map(({ id, label, icon: Icon }) => <button key={id} onClick={() => onSelect(id)} className={`flex min-w-0 flex-col items-center gap-1 px-2 py-1 text-[9px] ${active === id ? accentClass : "text-muted-foreground"}`}><Icon className="size-4" /><span className="max-w-[72px] truncate">{label}</span></button>)}</nav>
    </div>
  </div>;
}
