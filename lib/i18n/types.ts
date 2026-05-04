export type Locale = "en" | "zh";

export type Messages = {
  header: {
    title: string;
    switchLanguage: string;
    switchLanguageAriaLabel: string;
    githubAriaLabel: string;
  };
  workflow: {
    title: string;
    steps: {
      select: string;
      rename: string;
      download: string;
    };
  };
  upload: {
    title: string;
    choosePrompt: string;
    chooseButton: string;
    pureFrontend: string;
    preserveExtensions: string;
    notesAriaLabel: string;
    summaryTitle: string;
    emptySummary: string;
    noFilesSelected: string;
    startRenaming: string;
    filesReady: (count: number) => string;
    summaryAria: (total: number, completed: number, pending: number) => string;
    pendingName: (extension: string) => string;
    stateReady: string;
    statePending: string;
    reset: string;
  };
  rename: {
    badge: string;
    title: string;
    originalFilename: string;
    newFilename: string;
    previous: string;
    confirmAndContinue: string;
    fullscreen: string;
    exitFullscreen: string;
    fullscreenTitle: string;
    fullscreenDescription: string;
    renamingStatus: (current: number, total: number) => string;
    previewVideo: (name: string) => string;
  };
  review: {
    badge: string;
    plannedDownloads: (count: number) => string;
    title: string;
    edit: string;
    downloadsTriggered: string;
    backToRename: string;
    preparingDownloads: string;
    downloadRenamedFiles: string;
    readyForDownload: (count: number) => string;
  };
};
