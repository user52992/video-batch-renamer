import type { Messages } from "@/lib/i18n/types";

export type WorkflowStage = "upload" | "rename" | "review";

export type WorkspaceText = Messages;

export type FileSummaryItem = {
  id: string;
  originalName: string;
  plannedName: string;
  isReady: boolean;
};
