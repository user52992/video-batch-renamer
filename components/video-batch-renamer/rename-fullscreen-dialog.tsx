import { FilePenLine, Minimize2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { WorkspaceText } from "@/components/video-batch-renamer/types";

type RenameFullscreenDialogProps = {
  text: WorkspaceText;
  currentIndex: number;
  totalFiles: number;
  currentFileName: string;
  draftName: string;
  previewUrl: string;
  statusId: string;
  fullscreenTitleId: string;
  fullscreenDescriptionId: string;
  onDraftNameChange: (value: string) => void;
  onConfirm: () => void;
  onPrevious: () => void;
  onClose: () => void;
};

export function RenameFullscreenDialog({
  text,
  currentIndex,
  totalFiles,
  currentFileName,
  draftName,
  previewUrl,
  statusId,
  fullscreenTitleId,
  fullscreenDescriptionId,
  onDraftNameChange,
  onConfirm,
  onPrevious,
  onClose,
}: RenameFullscreenDialogProps) {
  return (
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
              {currentIndex + 1} / {totalFiles}
            </Badge>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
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
              title={text.rename.previewVideo(currentFileName)}
              aria-label={text.rename.previewVideo(currentFileName)}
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
              <p className="break-all text-lg">{currentFileName}</p>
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
                onChange={(event) => onDraftNameChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    onConfirm();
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
                onClick={onPrevious}
                disabled={currentIndex === 0}
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                {text.rename.previous}
              </Button>
              <Button
                size="lg"
                onClick={onConfirm}
                className="bg-white text-black hover:bg-white/90"
              >
                {text.rename.confirmAndContinue}
                <FilePenLine className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
