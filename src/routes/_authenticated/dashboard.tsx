import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/AppShell";
import { ArrowRight, ClipboardList, MessageCircle, Map, Wrench } from "lucide-react";
import { MoatMeters, type MoatRow } from "@/components/MoatMeters";
import { useServerFn } from "@tanstack/react-start";
import { generateMoatProfile } from "@/lib/moat-intelligence.functions";
import { toast } from "sonner";
import { getLayer1Profile } from "@/features/assessment/api/layer1.functions";
import { Layer1ProfileCard } from "@/features/assessment/components/Layer1ProfileCard";
import type { Layer1Profile } from "@/features/assessment/types/layer1";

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
      <div className="space-y-7">
        <header className="border-b border-border pb-5">
          <p className="text-sm font-medium text-muted-foreground">{greeting}, {s.name}</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">What’s next?</h1>
        </header>

        <section aria-labelledby="next-step-title" className="rounded-md bg-secondary/60 p-5 sm:p-6">
          <p className="text-sm font-semibold text-accent">Your next step</p>
          {s.nextTask ? (
            <>
              <h2 id="next-step-title" className="mt-2 text-xl font-bold">{s.nextTask.title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{s.nextTask.description}</p>
              <Button asChild variant="outline" className="mt-4 min-h-11">
                <Link to="/roadmap">Open your plan <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </>
          ) : s.total > 0 ? (
            <>
              <h2 id="next-step-title" className="mt-2 text-xl font-bold">You’ve finished this plan.</h2>
              <p className="mt-2 text-sm text-muted-foreground">Take a moment, then decide what you want to work on next.</p>
              <Button asChild variant="outline" className="mt-4 min-h-11">
                <Link to="/roadmap">Review your plan <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </>
          ) : s.hasReport ? (
            <>
              <h2 id="next-step-title" className="mt-2 text-xl font-bold">Turn your direction into a plan.</h2>
              <p className="mt-2 text-sm text-muted-foreground">Choose a first action that fits your time and situation.</p>
              <Button asChild variant="outline" className="mt-4 min-h-11">
                <Link to="/roadmap">Build a plan <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </>
          ) : (
            <>
              <h2 id="next-step-title" className="mt-2 text-xl font-bold">Start with what fits you.</h2>
              <p className="mt-2 text-sm text-muted-foreground">A few questions can help you see your strengths and what matters to you.</p>
              <Button asChild variant="outline" className="mt-4 min-h-11">
                <Link to="/assessment-v2">Start discovering <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </>
          )}
        </section>

        <section aria-labelledby="direction-title" className="border-b border-border pb-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Your direction</p>
              <h2 id="direction-title" className="mt-1 text-xl font-bold">
                {s.hasReport ? s.topPath ?? "Your career report is ready" : s.layer1Profile ? "Your first insights are ready" : "Still exploring"}
              </h2>
            </div>
            {s.hasReport ? (
              <Button asChild variant="ghost" className="min-h-11 px-2">
                <Link to="/report">View report <ArrowRight aria-hidden="true" /></Link>
              </Button>
            ) : (
              <Button asChild variant="ghost" className="min-h-11 px-2">
                <Link to="/assessment-v2">{s.layer1Profile ? "Review insights" : "Explore"} <ArrowRight aria-hidden="true" /></Link>
              </Button>
            )}
          </div>
          {!s.hasReport && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {s.layer1Profile ? "Your answers are a starting point, not a fixed label." : "You can explore at your own pace and change your mind along the way."}
            </p>
          )}
        </section>

        {s.total > 0 && (
          <section aria-label="Plan progress" className="border-b border-border pb-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">Your plan</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.done} of {s.total} steps complete</p>
              </div>
              <span className="text-xl font-bold tabular-nums">{pct}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-label="Plan completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
              <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${pct}%` }} />
            </div>
            <Link to="/roadmap" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
              See all steps <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        )}

        {s.layer1Profile ? <Layer1ProfileCard profile={s.layer1Profile} /> : null}

        <details className="border-b border-border pb-5">
          <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">More about what shapes your choices</summary>
          <div className="mt-3">
            <MoatMeters moat={moat} onGenerate={handleGenerateMoat} generating={generating} />
          </div>
        </details>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/vocational" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
            <Wrench className="h-4 w-4" aria-hidden="true" /> Explore vocational paths
          </Link>
          <Link to="/chat" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Talk to Saarthi
          </Link>
          <Link to="/assessment-v2" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
            <ClipboardList className="h-4 w-4" aria-hidden="true" /> Assessment
          </Link>
          <Link to="/report" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
            <FileText className="h-4 w-4" aria-hidden="true" /> Career report
          </Link>
        </div>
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
