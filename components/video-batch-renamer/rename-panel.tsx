import { FilePenLine, Maximize2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { WorkspaceText } from "@/components/video-batch-renamer/types";

type RenamePanelProps = {
  text: WorkspaceText;
  currentIndex: number;
  totalFiles: number;
  currentFileName: string;
  draftName: string;
  previewUrl: string;
  statusId: string;
  onDraftNameChange: (value: string) => void;
  onConfirm: () => void;
  onPrevious: () => void;
  onOpenFullscreen: () => void;
};

export function RenamePanel({
  text,
  currentIndex,
  totalFiles,
  currentFileName,
  draftName,
  previewUrl,
  statusId,
  onDraftNameChange,
  onConfirm,
  onPrevious,
  onOpenFullscreen,
}: RenamePanelProps) {
  return (
    <Card className="border-border/60 bg-card/95 shadow-[0_24px_90px_rgba(15,23,42,0.08)]">
      <CardHeader className="gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{text.rename.badge}</Badge>
            <Badge variant="outline">
              {currentIndex + 1} / {totalFiles}
            </Badge>
          </div>
          <Button variant="outline" size="sm" onClick={onOpenFullscreen}>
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
            title={text.rename.previewVideo(currentFileName)}
            aria-label={text.rename.previewVideo(currentFileName)}
            className="aspect-video w-full"
          />
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
              {text.rename.originalFilename}
            </p>
            <p className="mt-2 break-all text-sm font-medium text-foreground">
              {currentFileName}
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
              onChange={(event) => onDraftNameChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onConfirm();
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
          onClick={onPrevious}
          disabled={currentIndex === 0}
        >
          {text.rename.previous}
        </Button>
        <Button size="lg" onClick={onConfirm}>
          {text.rename.confirmAndContinue}
          <FilePenLine className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
