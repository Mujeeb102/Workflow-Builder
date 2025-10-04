"use client";

import React from "react";
import { useWorkflowContext } from "./workflow-provider";
import type { NodeType } from "@/lib/types";
import { CanvasNode } from "./canvas-node";
import { ScrollArea } from "../ui/scroll-area";
import { Workflow } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

export default function Canvas() {
  const { nodes, addNode, isLoaded } = useWorkflowContext();

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const type = event.dataTransfer.getData(
      "application/reactflow"
    ) as NodeType;

    if (typeof type === "undefined" || !type) {
      return;
    }

    addNode(type);
  };

  if (!isLoaded) {
    return (
      <div className="flex-1 p-8">
        <div className="mx-auto max-w-2xl space-y-8">
          <Skeleton className="h-32 w-full rounded-lg" />
          <Skeleton className="h-8 w-12 self-center rounded-lg" />
          <Skeleton className="h-32 w-full rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1" onDragOver={onDragOver} onDrop={onDrop}>
      <ScrollArea className="h-full">
        <div className="p-4 sm:p-8">
          <div className="mx-auto max-w-2xl">
            {nodes.length === 0 ? (
              <div className="flex h-[calc(100vh-10rem)] items-center justify-center rounded-lg border-2 border-dashed">
                <div className="text-center text-muted-foreground">
                  <Workflow className="mx-auto h-12 w-12" />
                  <p className="mt-4 font-semibold">Empty Canvas</p>
                  <p className="mt-1 text-sm">
                    Drag and drop blocks here to start.
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative space-y-4">
                {nodes.map((node, index) => (
                  <React.Fragment key={node.id}>
                    <CanvasNode node={node} />
                    {index < nodes.length - 1 && (
                      <div className="relative h-8">
                        <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
