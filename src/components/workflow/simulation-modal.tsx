"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";
import { useWorkflowContext } from "./workflow-provider";
import { Mail, Timer, MessageSquare, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Badge } from "../ui/badge";

type SimulationModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

const NODE_ICONS: Record<string, React.ReactNode> = {
  "send-email": <Mail className="h-5 w-5" />,
  "wait-days": <Timer className="h-5 w-5" />,
  "send-whatsapp": <MessageSquare className="h-5 w-5" />,
};

export function SimulationModal({
  isOpen,
  onOpenChange,
}: SimulationModalProps) {
  const { nodes } = useWorkflowContext();

  const renderProps = (node: (typeof nodes)[0]) => {
    switch (node.type) {
      case "send-email":
        return (
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold">Subject:</span>{" "}
              {node.props.subject}
            </p>
            <p className="line-clamp-2">
              <span className="font-semibold">Body:</span> {node.props.body}
            </p>
          </div>
        );
      case "wait-days":
        return (
          <p className="text-sm">
            <span className="font-semibold">Duration:</span> {node.props.days}{" "}
            day(s)
          </p>
        );
      case "send-whatsapp":
        return (
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold">To:</span>{" "}
              {node.props.phoneNumber}
            </p>
            <p className="line-clamp-2">
              <span className="font-semibold">Message:</span>{" "}
              {node.props.message}
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">
            Workflow Simulation
          </DialogTitle>
          <DialogDescription>
            This is a preview of the steps in your automated workflow.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-4 py-4">
            {nodes.map((node, index) => (
              <div key={node.id} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <Badge variant="secondary" className="z-10">
                    {index + 1}
                  </Badge>
                  {index < nodes.length - 1 && (
                    <div className="h-full min-h-24 w-px bg-border" />
                  )}
                </div>
                <Card className="flex-1">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      {NODE_ICONS[node.type]}
                    </div>
                    <div>
                      <CardTitle className="text-base">{node.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    {renderProps(node)}
                  </CardContent>
                </Card>
              </div>
            ))}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-card">
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <p className="text-sm font-semibold text-muted-foreground">
                End of workflow
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
