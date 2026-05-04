import type { Messages } from "@/lib/i18n/types";

export const en: Messages = {
  header: {
    title: "Video Batch Renamer",
    switchLanguage: "中文",
    switchLanguageAriaLabel: "Switch language to Chinese",
    githubAriaLabel: "Open the GitHub repository",
  },
  workflow: {
    title: "Select. Rename. Download.",
    steps: {
      select: "1. Select files",
      rename: "2. Rename in sequence",
      download: "3. Download renamed batch",
    },
  },
  upload: {
    title: "Select video files",
    choosePrompt: "Click to choose files",
    chooseButton: "Choose videos",
    pureFrontend: "Pure frontend implementation.",
    preserveExtensions: "Extensions are preserved automatically.",
    notesAriaLabel: "File naming notes",
    summaryTitle: "Batch summary",
    emptySummary: "Select videos to initialize the queue.",
    noFilesSelected: "No files selected",
    startRenaming: "Start renaming",
    filesReady: (count) => `${count} file${count > 1 ? "s" : ""} ready.`,
    summaryAria: (total, completed, pending) =>
      `Batch summary: ${total} files, ${completed} completed, ${pending} pending.`,
    pendingName: (extension) => `Pending${extension ? ` (${extension})` : ""}`,
    stateReady: "Ready",
    statePending: "Pending",
    reset: "Reset",
  },
  rename: {
    badge: "Rename step",
    title: "Preview and rename the current file",
    originalFilename: "Original filename",
    newFilename: "New filename",
    previous: "Previous",
    confirmAndContinue: "Confirm and continue",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    fullscreenTitle: "Fullscreen rename mode",
    fullscreenDescription:
      "Preview the current video and edit its filename in a focused fullscreen layout.",
    renamingStatus: (current, total) => `Renaming file ${current} of ${total}.`,
    previewVideo: (name) => `Preview video for ${name}`,
  },
  review: {
    badge: "Review",
    plannedDownloads: (count) => `${count} planned downloads`,
    title: "Confirm the rename plan and export",
    edit: "Edit",
    downloadsTriggered: "Downloads have been triggered for the current rename plan.",
    backToRename: "Back to rename",
    preparingDownloads: "Preparing downloads...",
    downloadRenamedFiles: "Download renamed files",
    readyForDownload: (count) =>
      `${count} renamed file${count > 1 ? "s" : ""} ready for download.`,
  },
};
