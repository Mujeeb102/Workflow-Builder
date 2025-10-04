'use client';

import { useWorkflow } from '@/hooks/use-workflow';
import type { WorkflowNode, NodeType, NodeProps } from '@/lib/types';
import React, { createContext, useContext } from 'react';

type WorkflowContextType = {
  nodes: WorkflowNode[];
  isLoaded: boolean;
  addNode: (type: NodeType) => void;
  updateNode: (id: string, newProps: Partial<NodeProps>) => void;
  removeNode: (id: string) => void;
  exportWorkflow: () => void;
  setNodes: React.Dispatch<React.SetStateAction<WorkflowNode[]>>;
};

const WorkflowContext = createContext<WorkflowContextType | null>(null);

export const WorkflowProvider = ({ children }: { children: React.ReactNode }) => {
  const workflow = useWorkflow();

  return (
    <WorkflowContext.Provider value={workflow}>
      {children}
    </WorkflowContext.Provider>
  );
};

export const useWorkflowContext = () => {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflowContext must be used within a WorkflowProvider');
  }
  return context;
};
