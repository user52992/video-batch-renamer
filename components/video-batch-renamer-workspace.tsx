"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Download,
  FilePenLine,
  FolderUp,
  Info,
  RefreshCcw,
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
import {
  downloadRenamedFile,
  isVideoFile,
  normalizeFileName,
  sleep,
  splitFileName,
} from "@/lib/video-batch-renamer";
import { cn } from "@/lib/utils";

type WorkflowStage = "upload" | "rename" | "review";

export function VideoBatchRenamerWorkspace() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [stage, setStage] = useState<WorkflowStage>("upload");
  const [files, setFiles] = useState<File[]>([]);
  const [renamePlan, setRenamePlan] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [draftName, setDraftName] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [didDownload, setDidDownload] = useState(false);

  const currentFile = files[currentIndex];
  const previewUrl = useMemo(() => {
    if (!currentFile) {
      return "";
    }

    return URL.createObjectURL(currentFile);
  }, [currentFile]);

  useEffect(() => {
    if (!previewUrl) {
      return;
    }

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const resetWorkflow = () => {
    setStage("upload");
    setFiles([]);
    setRenamePlan([]);
    setCurrentIndex(0);
    setDraftName("");
    setDidDownload(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getSuggestedName = (file: File, savedName?: string) => {
    if (savedName) {
      return savedName;
    }

    return file.name;
  };

  const openRenameStage = (index = 0, nextPlan = renamePlan) => {
    const file = files[index];

    if (!file) {
      return;
    }

    setStage("rename");
    setCurrentIndex(index);
    setDraftName(getSuggestedName(file, nextPlan[index]));
    setDidDownload(false);
  };

  const handleFilesSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextFiles = Array.from(event.target.files ?? []).filter(isVideoFile);

    setFiles(nextFiles);
    setRenamePlan([]);
    setCurrentIndex(0);
    setDraftName("");
    setStage("upload");
    setDidDownload(false);
  };

  const saveRenameAtIndex = (index: number, name: string) => {
    const file = files[index];

    if (!file) {
      return null;
    }

    const normalizedName = normalizeFileName(name, file.name);

    if (!normalizedName) {
      return null;
    }

    const nextPlan = [...renamePlan];
    nextPlan[index] = normalizedName;
    setRenamePlan(nextPlan);
    return nextPlan;
  };

  const handleStart = () => {
    if (files.length === 0) {
      return;
    }

    openRenameStage(0, []);
  };

  const handleConfirm = () => {
    const nextPlan = saveRenameAtIndex(currentIndex, draftName);

    if (!nextPlan) {
      return;
    }

    const nextIndex = currentIndex + 1;

    if (nextIndex >= files.length) {
      setStage("review");
      return;
    }

    setCurrentIndex(nextIndex);
    setDraftName(getSuggestedName(files[nextIndex], nextPlan[nextIndex]));
  };

  const handlePrevious = () => {
    if (currentIndex === 0) {
      return;
    }

    const nextPlan = saveRenameAtIndex(currentIndex, draftName) ?? renamePlan;
    const previousIndex = currentIndex - 1;

    setCurrentIndex(previousIndex);
    setDraftName(getSuggestedName(files[previousIndex], nextPlan[previousIndex]));
  };

  const handleEdit = (index: number) => {
    openRenameStage(index);
  };

  const handleDownloadAll = async () => {
    if (renamePlan.length !== files.length || renamePlan.some((name) => !name)) {
      return;
    }

    setIsDownloading(true);
    setDidDownload(false);

    try {
      for (let index = 0; index < files.length; index += 1) {
        downloadRenamedFile(files[index], renamePlan[index]);
        await sleep(250);
      }

      setDidDownload(true);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.92),_rgba(243,244,246,0.88)_35%,_rgba(229,231,235,0.82)_100%)] text-foreground">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.72),transparent_32%,rgba(17,24,39,0.03)_62%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(17,24,39,0.09),transparent_60%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between border-b border-border/60 pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted-foreground">
              Video Batch Renamer
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Video Batch Renamer
            </h1>
          </div>
          <a
            href="https://github.com/user52992/batch-rename-video-files"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the GitHub repository"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-background/85 text-foreground transition hover:border-foreground/20 hover:bg-background"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5 fill-current"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.18-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.3 1.18-3.11-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.19a10.94 10.94 0 0 1 5.78 0c2.2-1.5 3.16-1.19 3.16-1.19.63 1.58.24 2.75.12 3.04.74.81 1.18 1.85 1.18 3.11 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.03.78 2.08 0 1.5-.01 2.72-.01 3.09 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
        </header>

        <section className="grid flex-1 gap-6 py-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <Card className="border-border/60 bg-card/90 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="rounded-full px-3">
                    Frontend-only workflow
                  </Badge>
                  <Badge variant="outline">Offline-friendly</Badge>
                </div>
                <CardTitle className="text-2xl">
                  Upload videos, rename them one by one, then export the batch.
                </CardTitle>
                <CardDescription className="max-w-xl text-base leading-7">
                  This project keeps the original browser-only behavior: select
                  multiple local video files, preview each one, enter a new
                  filename, and download the renamed files directly from the
                  browser.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    label: "1. Select files",
                    detail: "Choose multiple video files from your device.",
                    active: stage === "upload",
                  },
                  {
                    label: "2. Rename in sequence",
                    detail: "Preview each video and confirm a new filename.",
                    active: stage === "rename",
                  },
                  {
                    label: "3. Download renamed batch",
                    detail: "Trigger browser downloads for all renamed files.",
                    active: stage === "review",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={cn(
                      "rounded-2xl border p-4 transition-colors",
                      item.active
                        ? "border-primary/30 bg-primary/5"
                        : "border-border/70 bg-background/75",
                    )}
                  >
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {stage === "upload" ? (
              <Card className="border-border/60 bg-card/90 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <CardTitle className="text-2xl">Select video files</CardTitle>
                      <CardDescription>
                        Choose multiple files and start the rename pass. Only local
                        browser APIs are used.
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={resetWorkflow}>
                      <RefreshCcw className="size-4" />
                      Reset
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-3xl border border-dashed border-border/80 bg-background/75 p-6">
                    <div className="flex flex-col items-start gap-4">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                        <FolderUp className="size-5" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-medium">Click to choose files</p>
                        <p className="text-sm text-muted-foreground">
                          Multiple selection is supported. The tool will keep the
                          files in the order returned by your browser.
                        </p>
                      </div>
                      <label
                        className={buttonVariants({ size: "lg" })}
                        htmlFor="video-batch-input"
                      >
                        Choose videos
                      </label>
                      <input
                        id="video-batch-input"
                        ref={fileInputRef}
                        type="file"
                        accept="video/*"
                        multiple
                        className="sr-only"
                        onChange={handleFilesSelected}
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border/70 bg-background/80 p-4 text-sm text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <Info className="mt-0.5 size-4 shrink-0" />
                      <p>
                        If you want to preserve the original extension, you can
                        type only the base filename. The current project will
                        append the original extension automatically when needed.
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <h3 className="text-lg font-medium">Batch summary</h3>
                      <p className="text-sm text-muted-foreground">
                        {files.length === 0
                          ? "No files selected yet."
                          : `${files.length} video file${files.length > 1 ? "s" : ""} loaded.`}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{files.length} files</Badge>
                      <Badge variant="outline">
                        {renamePlan.filter(Boolean).length} renamed
                      </Badge>
                      <Badge variant="outline">
                        {Math.max(files.length - renamePlan.filter(Boolean).length, 0)} pending
                      </Badge>
                    </div>

                    <div className="rounded-2xl border border-border/70 bg-background/80">
                      {files.length === 0 ? (
                        <div className="px-4 py-5 text-sm text-muted-foreground">
                          Select videos to initialize the queue.
                        </div>
                      ) : (
                        files.map((file, index) => {
                          const plannedName = renamePlan[index];
                          const { extension } = splitFileName(file.name);

                          return (
                            <div key={`${file.name}-${index}`}>
                              <div className="flex items-center justify-between gap-3 px-4 py-4">
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium text-foreground">
                                    {file.name}
                                  </p>
                                  <p className="truncate text-sm text-muted-foreground">
                                    {plannedName || `Pending${extension ? ` (${extension})` : ""}`}
                                  </p>
                                </div>
                                <Badge variant={plannedName ? "default" : "outline"}>
                                  {plannedName ? "Ready" : "Pending"}
                                </Badge>
                              </div>
                              {index < files.length - 1 ? <Separator /> : null}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-between gap-3">
                  <p className="text-sm text-muted-foreground">
                    {files.length > 0
                      ? `${files.length} file${files.length > 1 ? "s" : ""} ready`
                      : "No files selected"}
                  </p>
                  <Button size="lg" disabled={files.length === 0} onClick={handleStart}>
                    Start renaming
                    <ArrowRight className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            ) : null}

            {stage === "rename" && currentFile ? (
              <Card className="border-border/60 bg-card/95 shadow-[0_24px_90px_rgba(15,23,42,0.08)]">
                <CardHeader className="gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>Rename step</Badge>
                    <Badge variant="outline">
                      {currentIndex + 1} / {files.length}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">
                      Preview and rename the current file
                    </CardTitle>
                    <CardDescription>
                      Press Enter or click confirm to store the new filename and
                      advance to the next video.
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="overflow-hidden rounded-3xl border border-border/70 bg-black">
                    {/* biome-ignore lint/a11y/useMediaCaption: previewing local uploaded files */}
                    <video
                      key={previewUrl}
                      src={previewUrl}
                      controls
                      className="aspect-video w-full"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                        Original filename
                      </p>
                      <p className="mt-2 break-all text-sm font-medium text-foreground">
                        {currentFile.name}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="rename-input"
                        className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground"
                      >
                        New filename
                      </label>
                      <Input
                        id="rename-input"
                        autoFocus
                        value={draftName}
                        onChange={(event) => setDraftName(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            handleConfirm();
                          }
                        }}
                        className="h-11 bg-background/85"
                      />
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                  >
                    Previous
                  </Button>
                  <Button size="lg" onClick={handleConfirm}>
                    Confirm and continue
                    <FilePenLine className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            ) : null}

            {stage === "review" ? (
              <Card className="border-border/60 bg-card/95 shadow-[0_24px_90px_rgba(15,23,42,0.08)]">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>Review</Badge>
                    <Badge variant="outline">{files.length} planned downloads</Badge>
                  </div>
                  <CardTitle className="text-2xl">
                    Confirm the rename plan and export
                  </CardTitle>
                  <CardDescription>
                    Browsers may ask you to allow multiple downloads for this site.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-2xl border border-border/70 bg-background/80">
                    {files.map((file, index) => (
                      <div key={`${file.name}-${index}`}>
                        <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {file.name}
                            </p>
                            <p className="truncate text-sm text-muted-foreground">
                              {renamePlan[index]}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(index)}
                          >
                            Edit
                          </Button>
                        </div>
                        {index < files.length - 1 ? <Separator /> : null}
                      </div>
                    ))}
                  </div>

                  {didDownload ? (
                    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm text-foreground">
                      Downloads have been triggered for the current rename plan.
                    </div>
                  ) : null}
                </CardContent>
                <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                  <Button variant="outline" size="lg" onClick={() => openRenameStage(0)}>
                    Back to rename
                  </Button>
                  <Button size="lg" onClick={handleDownloadAll} disabled={isDownloading}>
                    <Download className="size-4" />
                    {isDownloading ? "Preparing downloads..." : "Download renamed files"}
                  </Button>
                </CardFooter>
              </Card>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
