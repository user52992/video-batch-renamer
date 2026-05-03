import { Button } from "@/components/ui/button";
import type { WorkspaceText } from "@/components/video-batch-renamer/types";
import { siteRepositoryUrl } from "@/lib/site";

type WorkspaceHeaderProps = {
  text: WorkspaceText;
  onToggleLocale: () => void;
};

export function WorkspaceHeader({
  text,
  onToggleLocale,
}: WorkspaceHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-border/60 pb-6">
      <h1 className="text-3xl tracking-tight text-foreground [font-family:var(--app-font-display)] sm:text-4xl">
        {text.header.title}
      </h1>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={onToggleLocale}
          aria-label={text.header.switchLanguageAriaLabel}
        >
          {text.header.switchLanguage}
        </Button>
        <a
          href={siteRepositoryUrl}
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
  );
}
