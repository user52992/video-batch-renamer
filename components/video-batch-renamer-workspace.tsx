"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Download,
  FilePenLine,
  FolderUp,
  Info,
  Maximize2,
  Minimize2,
  RefreshCcw,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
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
import { defaultLocale, messagesByLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type WorkflowStage = "upload" | "rename" | "review";
const LOCALE_STORAGE_KEY = "video-batch-renamer-locale";

export function VideoBatchRenamerWorkspace() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const renameHelpId = useId();
  const statusId = useId();
  const fullscreenTitleId = useId();
  const fullscreenDescriptionId = useId();
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") {
      return defaultLocale;
    }

    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return storedLocale === "en" || storedLocale === "zh"
      ? storedLocale
      : defaultLocale;
  });
  const [stage, setStage] = useState<WorkflowStage>("upload");
  const [files, setFiles] = useState<File[]>([]);
  const [renamePlan, setRenamePlan] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [draftName, setDraftName] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [didDownload, setDidDownload] = useState(false);
  const [isRenameFullscreen, setIsRenameFullscreen] = useState(false);

  const currentFile = files[currentIndex];
  const text = messagesByLocale[locale];
  const completedCount = renamePlan.filter(Boolean).length;
  const pendingCount = Math.max(files.length - completedCount, 0);
  const statusMessage =
    stage === "upload"
      ? files.length > 0
        ? text.upload.filesReady(files.length)
        : text.upload.noFilesSelected
      : stage === "rename"
        ? text.rename.renamingStatus(currentIndex + 1, files.length)
        : didDownload
          ? text.review.downloadsTriggered
          : text.review.readyForDownload(files.length);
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

  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  useEffect(() => {
    if (!isRenameFullscreen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsRenameFullscreen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isRenameFullscreen]);

  const resetWorkflow = () => {
    setStage("upload");
    setFiles([]);
    setRenamePlan([]);
    setCurrentIndex(0);
    setDraftName("");
    setDidDownload(false);
    setIsRenameFullscreen(false);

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
      setIsRenameFullscreen(false);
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

  const toggleLocale = () => {
    setLocale((currentLocale) => (currentLocale === "en" ? "zh" : "en"));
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
        <p id={statusId} aria-live="polite" className="sr-only">
          {statusMessage}
        </p>
        <header className="flex items-center justify-between border-b border-border/60 pb-6">
          <h1 className="text-3xl tracking-tight text-foreground [font-family:var(--app-font-display)] sm:text-4xl">
            {text.header.title}
          </h1>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLocale}
              aria-label={text.header.switchLanguageAriaLabel}
            >
              {text.header.switchLanguage}
            </Button>
            <a
              href="https://github.com/user52992/batch-rename-video-files"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={text.header.githubAriaLabel}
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
          </div>
        </header>

        <section className="grid flex-1 gap-6 py-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <Card className="border-border/60 bg-card/90 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl">
                  <h2>{text.workflow.title}</h2>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ol className="space-y-3">
                  {[
                  {
                    label: text.workflow.steps.select,
                    active: stage === "upload",
                  },
                  {
                    label: text.workflow.steps.rename,
                    active: stage === "rename",
                  },
                  {
                    label: text.workflow.steps.download,
                    active: stage === "review",
                  },
                ].map((item) => (
                  <li
                    key={item.label}
                    className={cn(
                      "rounded-2xl border p-4 transition-colors",
                      item.active
                        ? "border-primary/30 bg-primary/5"
                        : "border-border/70 bg-background/75",
                    )}
                    aria-current={item.active ? "step" : undefined}
                  >
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                  </li>
                ))}
                </ol>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {stage === "upload" ? (
              <Card className="border-border/60 bg-card/90 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <CardTitle className="text-2xl">
                      <h2>{text.upload.title}</h2>
                    </CardTitle>
                    <Button variant="outline" size="sm" onClick={resetWorkflow}>
                      <RefreshCcw className="size-4" />
                      {text.upload.reset}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-3xl border border-dashed border-border/80 bg-background/75 p-6">
                    <div className="flex min-h-60 flex-col items-center justify-center gap-4 text-center">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                        <FolderUp className="size-5" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-medium">{text.upload.choosePrompt}</p>
                      </div>
                      <label
                        className={buttonVariants({ size: "lg" })}
                        htmlFor="video-batch-input"
                      >
                        {text.upload.chooseButton}
                      </label>
                      <input
                        id="video-batch-input"
                        ref={fileInputRef}
                        type="file"
                        accept="video/*"
                        multiple
                        className="sr-only"
                        onChange={handleFilesSelected}
                        aria-describedby={renameHelpId}
                      />
                    </div>
                  </div>

                  <div
                    id={renameHelpId}
                    className="rounded-2xl border border-border/70 bg-background/80 p-4 text-sm text-muted-foreground"
                  >
                    <div className="flex items-start gap-3">
                      <Info className="mt-0.5 size-4 shrink-0" />
                      <div className="space-y-1" role="note" aria-label="File naming notes">
                        <p>{text.upload.pureFrontend}</p>
                        <p>{text.upload.preserveExtensions}</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="text-lg font-medium">{text.upload.summaryTitle}</h3>

                    <div
                      className="rounded-2xl border border-border/70 bg-background/80"
                      role="status"
                      aria-label={text.upload.summaryAria(
                        files.length,
                        completedCount,
                        pendingCount,
                      )}
                    >
                      {files.length === 0 ? (
                        <div className="px-4 py-5 text-sm text-muted-foreground">
                          {text.upload.emptySummary}
                        </div>
                      ) : (
                        <ul>
                        {files.map((file, index) => {
                          const plannedName = renamePlan[index];
                          const { extension } = splitFileName(file.name);

                          return (
                            <li key={`${file.name}-${index}`}>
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
                                  {plannedName
                                    ? text.upload.stateReady
                                    : text.upload.statePending}
                                </Badge>
                              </div>
                              {index < files.length - 1 ? <Separator /> : null}
                            </li>
                          );
                        })}
                        </ul>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-between gap-3">
                  <p className="text-sm text-muted-foreground" aria-live="polite">
                    {statusMessage}
                  </p>
                  <Button size="lg" disabled={files.length === 0} onClick={handleStart}>
                    {text.upload.startRenaming}
                    <ArrowRight className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            ) : null}

            {stage === "rename" && currentFile ? (
              <Card className="border-border/60 bg-card/95 shadow-[0_24px_90px_rgba(15,23,42,0.08)]">
                <CardHeader className="gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{text.rename.badge}</Badge>
                      <Badge variant="outline">
                        {currentIndex + 1} / {files.length}
                      </Badge>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsRenameFullscreen(true)}
                    >
                      <Maximize2 className="size-4" />
                      {text.rename.fullscreen}
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">
                      <h2>{text.rename.title}</h2>
                    </CardTitle>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="overflow-hidden rounded-3xl border border-border/70 bg-black">
                    {/* biome-ignore lint/a11y/useMediaCaption: previewing local uploaded files */}
                    <video
                      key={previewUrl}
                      src={previewUrl}
                      controls
                      title={text.rename.previewVideo(currentFile.name)}
                      aria-label={text.rename.previewVideo(currentFile.name)}
                      className="aspect-video w-full"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                        {text.rename.originalFilename}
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
                        {text.rename.newFilename}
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
                        aria-describedby={statusId}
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
                    {text.rename.previous}
                  </Button>
                  <Button size="lg" onClick={handleConfirm}>
                    {text.rename.confirmAndContinue}
                    <FilePenLine className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            ) : null}

            {stage === "review" ? (
              <Card className="border-border/60 bg-card/95 shadow-[0_24px_90px_rgba(15,23,42,0.08)]">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{text.review.badge}</Badge>
                    <Badge variant="outline">
                      {text.review.plannedDownloads(files.length)}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl">
                    <h2>{text.review.title}</h2>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-2xl border border-border/70 bg-background/80">
                    <ul>
                    {files.map((file, index) => (
                      <li key={`${file.name}-${index}`}>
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
                            {text.review.edit}
                          </Button>
                        </div>
                        {index < files.length - 1 ? <Separator /> : null}
                      </li>
                    ))}
                    </ul>
                  </div>

                  {didDownload ? (
                    <div
                      className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm text-foreground"
                      role="status"
                      aria-live="polite"
                    >
                      {text.review.downloadsTriggered}
                    </div>
                  ) : null}
                </CardContent>
                <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                  <Button variant="outline" size="lg" onClick={() => openRenameStage(0)}>
                    {text.review.backToRename}
                  </Button>
                  <Button size="lg" onClick={handleDownloadAll} disabled={isDownloading}>
                    <Download className="size-4" />
                    {isDownloading
                      ? text.review.preparingDownloads
                      : text.review.downloadRenamedFiles}
                  </Button>
                </CardFooter>
              </Card>
            ) : null}
          </div>
        </section>
      </div>

      {stage === "rename" && currentFile && isRenameFullscreen ? (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby={fullscreenTitleId}
          aria-describedby={fullscreenDescriptionId}
        >
          <div className="flex min-h-screen flex-col px-6 py-6 sm:px-8">
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 pb-4 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-white text-black hover:bg-white">
                  {text.rename.badge}
                </Badge>
                <Badge variant="outline" className="border-white/30 text-white">
                  {currentIndex + 1} / {files.length}
                </Badge>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsRenameFullscreen(false)}
                className="border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white"
              >
                <Minimize2 className="size-4" />
                {text.rename.exitFullscreen}
              </Button>
            </div>

            <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-2xl">
                {/* biome-ignore lint/a11y/useMediaCaption: previewing local uploaded files */}
                <video
                  key={`${previewUrl}-fullscreen`}
                  src={previewUrl}
                  controls
                  autoPlay
                  title={text.rename.previewVideo(currentFile.name)}
                  aria-label={text.rename.previewVideo(currentFile.name)}
                  className="h-full max-h-[calc(100vh-9rem)] w-full bg-black object-contain"
                />
              </div>

              <div className="flex flex-col rounded-[2rem] border border-white/10 bg-white/8 p-5 text-white shadow-2xl backdrop-blur">
                <div className="sr-only">
                  <h2 id={fullscreenTitleId}>{text.rename.fullscreenTitle}</h2>
                  <p id={fullscreenDescriptionId}>
                    {text.rename.fullscreenDescription}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.24em] text-white/60">
                    {text.rename.originalFilename}
                  </p>
                  <p className="break-all text-lg">{currentFile.name}</p>
                </div>

                <div className="mt-6 space-y-2">
                  <label
                    htmlFor="rename-input-fullscreen"
                    className="text-sm uppercase tracking-[0.24em] text-white/60"
                  >
                    {text.rename.newFilename}
                  </label>
                  <Input
                    id="rename-input-fullscreen"
                    autoFocus
                    value={draftName}
                    onChange={(event) => setDraftName(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleConfirm();
                      }
                    }}
                    className="h-14 border-white/20 bg-white text-black shadow-none"
                    aria-describedby={statusId}
                  />
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                    className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    {text.rename.previous}
                  </Button>
                  <Button size="lg" onClick={handleConfirm} className="bg-white text-black hover:bg-white/90">
                    {text.rename.confirmAndContinue}
                    <FilePenLine className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
