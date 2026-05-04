"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { defaultLocale, messagesByLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import {
  downloadRenamedFile,
  isVideoFile,
  normalizeFileName,
  sleep,
  splitFileName,
} from "@/lib/video-batch-renamer";
import type { FileSummaryItem, WorkflowStage } from "@/components/video-batch-renamer/types";

const LOCALE_STORAGE_KEY = "video-batch-renamer-locale";

function readStoredLocale() {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  try {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return storedLocale === "en" || storedLocale === "zh"
      ? storedLocale
      : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

export function useVideoBatchRenamerWorkspace() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const renameHelpId = useId();
  const statusId = useId();
  const fullscreenTitleId = useId();
  const fullscreenDescriptionId = useId();
  const [localeOverride, setLocaleOverride] = useState<Locale | null>(null);
  const locale = useSyncExternalStore(
    () => () => undefined,
    () => localeOverride ?? readStoredLocale(),
    () => defaultLocale,
  );
  const [stage, setStage] = useState<WorkflowStage>("upload");
  const [files, setFiles] = useState<File[]>([]);
  const [renamePlan, setRenamePlan] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [draftName, setDraftName] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [didDownload, setDidDownload] = useState(false);
  const [isRenameFullscreen, setIsRenameFullscreen] = useState(false);

  const text = messagesByLocale[locale];
  const currentFile = files[currentIndex];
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

  const fileSummaryItems = useMemo<FileSummaryItem[]>(() => {
    return files.map((file, index) => {
      const plannedName = renamePlan[index];
      const { extension } = splitFileName(file.name);

      return {
        id: `${file.name}-${index}`,
        originalName: file.name,
        plannedName: plannedName || text.upload.pendingName(extension),
        isReady: Boolean(plannedName),
      };
    });
  }, [files, renamePlan, text.upload]);

  const summaryAriaLabel = text.upload.summaryAria(
    files.length,
    completedCount,
    pendingCount,
  );

  useEffect(() => {
    if (!previewUrl) {
      return;
    }

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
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
    setIsDownloading(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openRenameStage = (index = 0, nextPlan = renamePlan) => {
    const file = files[index];

    if (!file) {
      return;
    }

    setStage("rename");
    setCurrentIndex(index);
    setDraftName(nextPlan[index] || file.name);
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
    setIsRenameFullscreen(false);
    event.target.value = "";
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
    setDraftName(nextPlan[nextIndex] || files[nextIndex].name);
  };

  const handlePrevious = () => {
    if (currentIndex === 0) {
      return;
    }

    const nextPlan = saveRenameAtIndex(currentIndex, draftName) ?? renamePlan;
    const previousIndex = currentIndex - 1;

    setCurrentIndex(previousIndex);
    setDraftName(nextPlan[previousIndex] || files[previousIndex].name);
  };

  const handleEdit = (index: number) => {
    openRenameStage(index);
  };

  const toggleLocale = () => {
    const nextLocale = locale === "en" ? "zh" : "en";

    setLocaleOverride(nextLocale);

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access failures and keep the in-memory locale.
    }
  };

  const openRenameFullscreen = () => {
    setIsRenameFullscreen(true);
  };

  const closeRenameFullscreen = () => {
    setIsRenameFullscreen(false);
  };

  const handleDownloadAll = async () => {
    if (
      isDownloading ||
      files.length === 0 ||
      renamePlan.length !== files.length ||
      renamePlan.some((name) => !name)
    ) {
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

  return {
    fileInputRef,
    renameHelpId,
    statusId,
    fullscreenTitleId,
    fullscreenDescriptionId,
    text,
    stage,
    files,
    currentFile,
    currentIndex,
    draftName,
    isDownloading,
    didDownload,
    isRenameFullscreen,
    statusMessage,
    summaryAriaLabel,
    previewUrl,
    fileSummaryItems,
    setDraftName,
    resetWorkflow,
    handleFilesSelected,
    handleStart,
    handleConfirm,
    handlePrevious,
    handleEdit,
    toggleLocale,
    handleDownloadAll,
    openRenameFullscreen,
    closeRenameFullscreen,
    openRenameStage,
  };
}
