import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type {
  WorkflowStage,
  WorkspaceText,
} from "@/components/video-batch-renamer/types";

type WorkflowCardProps = {
  text: WorkspaceText;
  stage: WorkflowStage;
};

export function WorkflowCard({ text, stage }: WorkflowCardProps) {
  const steps = [
    {
      label: text.workflow.steps.select,
      active: stage === "upload",
    },
    {
      label: text.workflow.steps.rename,
      active: stage === "rename",
    },
    {
      label: text.workflow.steps.download,
      active: stage === "review",
    },
  ];

  return (
    <Card className="border-border/60 bg-card/90 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur">
      <CardHeader>
        <CardTitle className="text-2xl">
          <h2>{text.workflow.title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <ol className="space-y-3">
          {steps.map((item) => (
            <li
              key={item.label}
              className={cn(
                "rounded-2xl border p-4 transition-colors",
                item.active
                  ? "border-primary/30 bg-primary/5"
                  : "border-border/70 bg-background/75",
              )}
              aria-current={item.active ? "step" : undefined}
            >
              <p className="text-sm font-medium text-foreground">{item.label}</p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
