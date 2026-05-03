"use client";

import { RenameFullscreenDialog } from "@/components/video-batch-renamer/rename-fullscreen-dialog";
import { RenamePanel } from "@/components/video-batch-renamer/rename-panel";
import { ReviewPanel } from "@/components/video-batch-renamer/review-panel";
import { UploadPanel } from "@/components/video-batch-renamer/upload-panel";
import { useVideoBatchRenamerWorkspace } from "@/components/video-batch-renamer/use-video-batch-renamer-workspace";
import { WorkflowCard } from "@/components/video-batch-renamer/workflow-card";
import { WorkspaceHeader } from "@/components/video-batch-renamer/workspace-header";

export function VideoBatchRenamerWorkspace() {
  const workspace = useVideoBatchRenamerWorkspace();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.92),_rgba(243,244,246,0.88)_35%,_rgba(229,231,235,0.82)_100%)] text-foreground">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.72),transparent_32%,rgba(17,24,39,0.03)_62%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(17,24,39,0.09),transparent_60%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        <p id={workspace.statusId} aria-live="polite" className="sr-only">
          {workspace.statusMessage}
        </p>

        <WorkspaceHeader
          text={workspace.text}
          onToggleLocale={workspace.toggleLocale}
        />

        <section className="grid flex-1 gap-6 py-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <WorkflowCard text={workspace.text} stage={workspace.stage} />
          </div>

          <div className="space-y-6">
            {workspace.stage === "upload" ? (
              <UploadPanel
                text={workspace.text}
                fileInputRef={workspace.fileInputRef}
                renameHelpId={workspace.renameHelpId}
                statusMessage={workspace.statusMessage}
                fileSummaryItems={workspace.fileSummaryItems}
                filesCount={workspace.files.length}
                completedCount={workspace.completedCount}
                pendingCount={workspace.pendingCount}
                onFilesSelected={workspace.handleFilesSelected}
                onReset={workspace.resetWorkflow}
                onStart={workspace.handleStart}
              />
            ) : null}

            {workspace.stage === "rename" && workspace.currentFile ? (
              <RenamePanel
                text={workspace.text}
                currentIndex={workspace.currentIndex}
                totalFiles={workspace.files.length}
                currentFileName={workspace.currentFile.name}
                draftName={workspace.draftName}
                previewUrl={workspace.previewUrl}
                statusId={workspace.statusId}
                onDraftNameChange={workspace.setDraftName}
                onConfirm={workspace.handleConfirm}
                onPrevious={workspace.handlePrevious}
                onOpenFullscreen={workspace.openRenameFullscreen}
              />
            ) : null}

            {workspace.stage === "review" ? (
              <ReviewPanel
                text={workspace.text}
                filesCount={workspace.files.length}
                fileSummaryItems={workspace.fileSummaryItems}
                didDownload={workspace.didDownload}
                isDownloading={workspace.isDownloading}
                onEdit={workspace.handleEdit}
                onBackToRename={() => workspace.openRenameStage(0)}
                onDownloadAll={workspace.handleDownloadAll}
              />
            ) : null}
          </div>
        </section>
      </div>

      {workspace.stage === "rename" &&
      workspace.currentFile &&
      workspace.isRenameFullscreen ? (
        <RenameFullscreenDialog
          text={workspace.text}
          currentIndex={workspace.currentIndex}
          totalFiles={workspace.files.length}
          currentFileName={workspace.currentFile.name}
          draftName={workspace.draftName}
          previewUrl={workspace.previewUrl}
          statusId={workspace.statusId}
          fullscreenTitleId={workspace.fullscreenTitleId}
          fullscreenDescriptionId={workspace.fullscreenDescriptionId}
          onDraftNameChange={workspace.setDraftName}
          onConfirm={workspace.handleConfirm}
          onPrevious={workspace.handlePrevious}
          onClose={workspace.closeRenameFullscreen}
        />
      ) : null}
    </main>
  );
}
