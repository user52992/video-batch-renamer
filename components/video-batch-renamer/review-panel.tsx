import { Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

type ReviewPanelProps = {
  text: WorkspaceText;
  filesCount: number;
  fileSummaryItems: FileSummaryItem[];
  didDownload: boolean;
  isDownloading: boolean;
  onEdit: (index: number) => void;
  onBackToRename: () => void;
  onDownloadAll: () => void;
};

export function ReviewPanel({
  text,
  filesCount,
  fileSummaryItems,
  didDownload,
  isDownloading,
  onEdit,
  onBackToRename,
  onDownloadAll,
}: ReviewPanelProps) {
  return (
    <Card className="border-border/60 bg-card/95 shadow-[0_24px_90px_rgba(15,23,42,0.08)]">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{text.review.badge}</Badge>
          <Badge variant="outline">
            {text.review.plannedDownloads(filesCount)}
          </Badge>
        </div>
        <CardTitle className="text-2xl">
          <h2>{text.review.title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-2xl border border-border/70 bg-background/80">
          <ul>
            {fileSummaryItems.map((item, index) => (
              <li key={item.id}>
                <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {item.originalName}
                    </p>
                    <p className="truncate text-sm text-muted-foreground">
                      {item.plannedName}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(index)}
                  >
                    {text.review.edit}
                  </Button>
                </div>
                {index < fileSummaryItems.length - 1 ? <Separator /> : null}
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
        <Button variant="outline" size="lg" onClick={onBackToRename}>
          {text.review.backToRename}
        </Button>
        <Button size="lg" onClick={onDownloadAll} disabled={isDownloading}>
          <Download className="size-4" />
          {isDownloading
            ? text.review.preparingDownloads
            : text.review.downloadRenamedFiles}
        </Button>
      </CardFooter>
    </Card>
  );
}
