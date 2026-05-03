import {
  ArrowRight,
  Clapperboard,
  Download,
  FolderUp,
  GitBranch,
  ScanSearch,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const workflowSteps = [
  {
    title: "Drop files",
    description: "Load a folder of episodes, clips, or dailies in one pass.",
    icon: FolderUp,
  },
  {
    title: "Review names",
    description: "Apply a single naming rule and inspect every proposed rename.",
    icon: ScanSearch,
  },
  {
    title: "Export cleanly",
    description: "Download the renamed batch without leaving the browser.",
    icon: Download,
  },
];

const previewRows = [
  {
    original: "camera-a_take03_final.mp4",
    renamed: "scene-01_take-03_camera-a.mp4",
  },
  {
    original: "interview_jane_doe_v2.mov",
    renamed: "interview_jane-doe_master.mov",
  },
  {
    original: "drone-pass_004.MP4",
    renamed: "b-roll_drone-pass_004.mp4",
  },
];

const statCards = [
  { label: "Supported flow", value: "Upload -> Rename -> Export" },
  { label: "Runtime", value: "Pure frontend / no server roundtrip" },
  { label: "Refactor base", value: "shadcn/ui + Tailwind v4" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.92),_rgba(243,244,246,0.88)_35%,_rgba(229,231,235,0.82)_100%)] text-foreground">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.72),transparent_32%,rgba(17,24,39,0.03)_62%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(17,24,39,0.09),transparent_60%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-5 border-b border-border/60 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <Badge variant="secondary" className="gap-1.5 rounded-full px-3">
              <Sparkles className="size-3.5" />
              shadcn/ui refactor
            </Badge>
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">
                Video Batch Renamer
              </p>
              <div className="space-y-3">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                  Batch rename video files in a cleaner review workflow.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  视频文件批量重命名，聚焦在上传、预览、规则校对和批量导出。
                  The homepage now uses `shadcn/ui` primitives as the foundation
                  for the product shell.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              className={buttonVariants({ variant: "outline", size: "lg" })}
              href="https://github.com/user52992/batch-rename-video-files"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch className="size-4" />
              Repository
            </a>
            <a
              className={buttonVariants({ size: "lg" })}
              href="#workspace-preview"
            >
              View workspace
              <ArrowRight className="size-4" />
            </a>
          </div>
        </header>

        <section className="grid flex-1 gap-6 py-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-border/60 bg-card/90 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur">
            <CardHeader className="gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">Next 16</Badge>
                <Badge variant="outline">React 19</Badge>
                <Badge variant="outline">Tailwind 4</Badge>
              </div>
              <div className="space-y-2">
                <CardTitle className="text-2xl sm:text-3xl">
                  A tighter shell for the batch-renaming flow
                </CardTitle>
                <CardDescription className="max-w-2xl text-base leading-7">
                  The refactor replaces bespoke layout blocks with reusable
                  `shadcn/ui` primitives, so the next steps can focus on the
                  actual renaming workflow instead of redoing the visual system.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-3 sm:grid-cols-3">
                {statCards.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border/70 bg-background/80 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-3 text-sm font-medium leading-6 text-foreground">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-3">
                {workflowSteps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-border/70 bg-background/75 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                          <Icon className="size-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{step.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card
            id="workspace-preview"
            className="border-border/60 bg-card/95 shadow-[0_24px_90px_rgba(15,23,42,0.08)]"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Clapperboard className="size-4" />
                    Workspace preview
                  </CardTitle>
                  <CardDescription>
                    A shadcn-based panel for naming-rule preview and file review.
                  </CardDescription>
                </div>
                <Badge>Prototype</Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="rename-pattern"
                  className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground"
                >
                  Rename pattern
                </label>
                <Input
                  id="rename-pattern"
                  readOnly
                  value="scene-{index}_take-{take}_{camera}"
                  className="h-10 bg-background/85"
                />
              </div>

              <div className="rounded-2xl border border-border/70 bg-background/80">
                {previewRows.map((row, index) => (
                  <div key={row.original}>
                    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {row.original}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">
                          {row.renamed}
                        </p>
                      </div>
                      <Badge variant="outline" className="w-fit">
                        Ready
                      </Badge>
                    </div>
                    {index < previewRows.length - 1 ? <Separator /> : null}
                  </div>
                ))}
              </div>
            </CardContent>

            <CardFooter className="flex flex-wrap justify-between gap-3">
              <Button variant="outline" size="lg">
                Review batch
              </Button>
              <Button size="lg">
                Export renamed files
                <ArrowRight className="size-4" />
              </Button>
            </CardFooter>
          </Card>
        </section>
      </div>
    </main>
  );
}
