import { ArrowRight, FolderUp, Info, RefreshCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type {
  FileSummaryItem,
  WorkspaceText,
} from "@/components/video-batch-renamer/types";

type UploadPanelProps = {
  text: WorkspaceText;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  renameHelpId: string;
  statusMessage: string;
  fileSummaryItems: FileSummaryItem[];
  filesCount: number;
  completedCount: number;
  pendingCount: number;
  onFilesSelected: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
  onStart: () => void;
};

export function UploadPanel({
  text,
  fileInputRef,
  renameHelpId,
  statusMessage,
  fileSummaryItems,
  filesCount,
  completedCount,
  pendingCount,
  onFilesSelected,
  onReset,
  onStart,
}: UploadPanelProps) {
  return (
    <Card className="border-border/60 bg-card/90 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-2xl">
            <h2>{text.upload.title}</h2>
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onReset}>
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
              onChange={onFilesSelected}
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
              filesCount,
              completedCount,
              pendingCount,
            )}
          >
            {fileSummaryItems.length === 0 ? (
              <div className="px-4 py-5 text-sm text-muted-foreground">
                {text.upload.emptySummary}
              </div>
            ) : (
              <ul>
                {fileSummaryItems.map((item, index) => (
                  <li key={item.id}>
                    <div className="flex items-center justify-between gap-3 px-4 py-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {item.originalName}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">
                          {item.plannedName}
                        </p>
                      </div>
                      <Badge variant={item.isReady ? "default" : "outline"}>
                        {item.isReady ? text.upload.stateReady : text.upload.statePending}
                      </Badge>
                    </div>
                    {index < fileSummaryItems.length - 1 ? <Separator /> : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {statusMessage}
        </p>
        <Button size="lg" disabled={filesCount === 0} onClick={onStart}>
          {text.upload.startRenaming}
          <ArrowRight className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
