'use client';

import { Play, Download, Workflow } from 'lucide-react';
import { Button } from './ui/button';
import { useWorkflowContext } from './workflow/workflow-provider';
import { SimulationModal } from './workflow/simulation-modal';
import { useState } from 'react';

export default function Header() {
  const { exportWorkflow, nodes } = useWorkflowContext();
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Workflow className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-xl font-bold tracking-tight text-foreground">
            Workflow Builder
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSimulationOpen(true)}
            disabled={nodes.length === 0}
          >
            <Play />
            Simulate
          </Button>
          <Button size="sm" onClick={exportWorkflow} disabled={nodes.length === 0}>
            <Download />
            Export
          </Button>
        </div>
      </header>
      <SimulationModal
        isOpen={isSimulationOpen}
        onOpenChange={setIsSimulationOpen}
      />
    </>
  );
}
