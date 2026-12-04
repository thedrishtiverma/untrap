import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/AppShell";
import { ArrowUpRight, ClipboardList, MessageCircle, Sparkles, Target } from "lucide-react";
import { MoatMeters, type MoatRow } from "@/components/MoatMeters";
import { useServerFn } from "@tanstack/react-start";
import { generateMoatProfile } from "@/lib/moat-intelligence.functions";
import { toast } from "sonner";
import { getLayer1Profile } from "@/features/assessment/api/layer1.functions";
import { Layer1ProfileCard } from "@/features/assessment/components/Layer1ProfileCard";
import type { Layer1Profile } from "@/features/assessment/types/layer1";
import { SignalMap } from "@/components/SignalMap";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [
    { title: "Dashboard · UNTRAP" },
    { name: "description", content: "Your UNTRAP dashboard — track your career clarity progress, roadmap, and next steps." },
    { name: "robots", content: "noindex" },
  ] }),
  component: Dashboard,
});

interface State {
  name: string;
  topPath?: string;
  done: number;
  total: number;
  hasReport: boolean;
  layer1Profile: Layer1Profile | null;
  nextTask?: { id: string; title: string; description: string };
}

function Dashboard() {
  const navigate = useNavigate();
  const [s, setS] = useState<State | null>(null);
  const [moat, setMoat] = useState<MoatRow | null>(null);
  const [generating, setGenerating] = useState(false);
  const genMoat = useServerFn(generateMoatProfile);
  const loadLayer1Profile = useServerFn(getLayer1Profile);

  const loadMoat = async (userId: string) => {
    const { data } = await supabase
      .from("student_moat_profile")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    setMoat((data as unknown as MoatRow) ?? null);
  };

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [{ data: profile }, { data: report }, { data: tasks }, layer1Profile] = await Promise.all([
        supabase.from("profiles").select("name,onboarded").eq("id", user.id).maybeSingle(),
        supabase.from("career_reports").select("career_paths").eq("user_id", user.id).maybeSingle(),
        supabase.from("roadmap_tasks").select("id,title,description,completed,task_order").eq("user_id", user.id).order("task_order"),
        loadLayer1Profile().catch(() => null),
      ]);

      if (!profile?.onboarded) { navigate({ to: "/onboarding" }); return; }

      const list = tasks ?? [];
      const next = list.find((t) => !t.completed);
      const paths = (report?.career_paths ?? []) as { title: string }[];
      setS({
        name: profile?.name ?? "Friend",
        topPath: paths[0]?.title,
        done: list.filter((t) => t.completed).length,
        total: list.length,
        hasReport: !!report,
        layer1Profile,
        nextTask: next ? { id: next.id, title: next.title, description: next.description } : undefined,
      });
      void loadMoat(user.id);
    })();
  }, [loadLayer1Profile, navigate]);

  const handleGenerateMoat = async () => {
    setGenerating(true);
    try {
      await genMoat();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) await loadMoat(user.id);
      toast.success("Your invisible-forces map is ready");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not map invisible forces");
    } finally {
      setGenerating(false);
    }
  };

  if (!s) return <AppShell><div className="h-40 animate-pulse rounded-3xl bg-secondary" /></AppShell>;

  const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
  const greeting = greetingFor(new Date().getHours());

  return (
    <AppShell>
      <div className="space-y-6 animate-break-up">
        <header>
          <p className="font-mono text-[10px] uppercase tracking-wider text-foreground/45">Dossier // {new Date().toISOString().slice(0, 10)} // status: active</p>
          <p className="mt-2 text-sm font-semibold text-foreground/55">{greeting},</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Welcome back, {s.name}.
          </h1>
        </header>

        {/* Career identity card — Obsidian premium surface */}
        <p className="-mb-4 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">[01] Direction file</p>
        <div className="untrap-obsidian crop-marks relative overflow-hidden rounded-2xl p-6 text-background shadow-pop">
          <SignalMap compact className="absolute inset-x-0 bottom-0 opacity-20 mix-blend-screen" />
          <div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-background/70 backdrop-blur">
            <Sparkles className="h-3 w-3 text-accent" /> Direction
          </div>
          {s.hasReport ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-widest text-background/55">Your current path</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-background">
                {s.topPath ?? "Multiple paths"}
              </h2>
              <p className="mt-3 font-serif text-base italic font-light text-background/70">
                "You are designing your future, one decision at a time."
              </p>
              <Link to="/report" className="mt-5 inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-xs font-semibold text-foreground hover:translate-y-[-1px] transition">
                View full report <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </>
          ) : s.layer1Profile ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-widest text-background/55">Layer 1 complete</p>
              <h2 className="mt-3 max-w-sm text-2xl font-extrabold leading-tight text-background">
                Your working patterns are ready to explore.
              </h2>
              <Link to="/assessment-v2" className="mt-5 inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-xs font-semibold text-foreground hover:translate-y-[-1px] transition">
                Review my patterns <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </>
          ) : (
            <>
              <h2 className="mt-2 max-w-xs text-2xl font-bold leading-tight text-background">
                Take the quiz to unlock your direction.
              </h2>
              <Link to="/assessment-v2" className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground orange-glow hover:translate-y-[-1px] transition">
                Start 5-min quiz <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>

        {s.layer1Profile ? <Layer1ProfileCard profile={s.layer1Profile} /> : null}

        {/* Progress */}
        <div className="relative overflow-hidden rounded-lg border border-foreground/12 bg-card p-5 shadow-soft">
          <div aria-hidden className="absolute inset-0 blueprint-grid opacity-60" />
          <div className="relative flex items-baseline justify-between">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider">[02] Runway · 30 days</p>
            <span className="text-2xl font-extrabold tracking-tight text-foreground">{pct}<span className="text-sm font-bold text-foreground/40">%</span></span>
          </div>
          <div className="relative mt-3 grid grid-cols-30 gap-[3px]" style={{ gridTemplateColumns: "repeat(30, minmax(0, 1fr))" }}>
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className={`h-4 rounded-[2px] ${i < Math.round((pct / 100) * 30) ? "bg-accent" : "bg-foreground/10"}`} />
            ))}
          </div>
          <p className="relative mt-3 font-mono text-[11px] text-foreground/55">{s.done} of {s.total || "—"} tasks completed</p>
        </div>

        {/* Invisible Forces — UNTRAP moat */}
        <MoatMeters moat={moat} onGenerate={handleGenerateMoat} generating={generating} />


        {/* Today's mission */}
        <div className="crop-marks rounded-lg border border-foreground/12 bg-card p-5 shadow-soft">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
            <Target className="h-4 w-4" /> [03] Today's mission
          </div>
          {s.nextTask ? (
            <>
              <p className="mt-3 text-lg font-bold leading-snug">{s.nextTask.title}</p>
              <p className="mt-1 text-sm text-foreground/60">{s.nextTask.description}</p>
              <Link to="/roadmap" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                Open roadmap <ArrowUpRight className="h-4 w-4" />
              </Link>
            </>
          ) : s.total === 0 ? (
            <>
              <p className="mt-3 text-sm text-foreground/60">Build your 30-day plan from your career report.</p>
              <Link to="/roadmap" className="mt-4 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background">
                Build roadmap <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </>
          ) : (
            <p className="mt-3 text-sm text-foreground/60">🎉 All tasks done. Time to plan the next month.</p>
          )}
        </div>

        {/* Saarthi CTA */}
        <Link
          to="/chat"
          className="lift lift-hover group flex items-center gap-4 rounded-[24px] border border-foreground/8 bg-card p-5 shadow-soft"
        >
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-foreground text-background">
            <MessageCircle className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold">Ask Saarthi AI</p>
            <p className="text-xs text-foreground/55">Stuck, confused, or just need to think out loud?</p>
          </div>
          <ArrowUpRight className="h-5 w-5 text-foreground/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>

        <Link to="/assessment-v2" className="flex items-center gap-3 rounded-2xl bg-secondary p-4 text-sm font-medium text-foreground/70 hover:text-foreground">
          <ClipboardList className="h-4 w-4 text-accent" />
          Retake the quiz anytime
        </Link>
      </div>
    </AppShell>
  );
}

function greetingFor(hour: number) {
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";
  return "Good night";
}
