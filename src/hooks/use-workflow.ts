'use client';

import type { WorkflowNode, NodeType, NodeProps } from '@/lib/types';
import { useState, useEffect, useCallback } from 'react';
import { nanoid } from 'nanoid';

const LOCAL_STORAGE_KEY = 'flowcraft-workflow';

const NODE_METADATA: Record<
  NodeType,
  { name: string; description: string; defaultProps: NodeProps }
> = {
  'send-email': {
    name: 'Send Email',
    description: 'Sends an email to a recipient.',
    defaultProps: { subject: 'Hello!', body: 'This is a reminder.' },
  },
  'wait-days': {
    name: 'Wait',
    description: 'Pauses the workflow for a number of days.',
    defaultProps: { days: 1 },
  },
  'send-whatsapp': {
    name: 'Send WhatsApp',
    description: 'Sends a message to a WhatsApp number.',
    defaultProps: { phoneNumber: '', message: 'WhatsApp reminder!' },
  },
};

export const useWorkflow = () => {
  const [nodes, setNodes] = useState<WorkflowNode[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedWorkflow = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedWorkflow) {
        setNodes(JSON.parse(savedWorkflow));
      }
    } catch (error) {
      console.error('Failed to load workflow from local storage:', error);
      setNodes([]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nodes));
      } catch (error) {
        console.error('Failed to save workflow to local storage:', error);
      }
    }
  }, [nodes, isLoaded]);

  const addNode = useCallback((type: NodeType) => {
    const metadata = NODE_METADATA[type];
    const newNode: WorkflowNode = {
      id: nanoid(),
      type,
      name: metadata.name,
      description: metadata.description,
      props: metadata.defaultProps,
    };
    setNodes((prevNodes) => [...prevNodes, newNode]);
  }, []);

  const updateNode = useCallback((id: string, newProps: Partial<NodeProps>) => {
    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === id ? { ...node, props: { ...node.props, ...newProps } } : node
      )
    );
  }, []);

  const removeNode = useCallback((id: string) => {
    setNodes((prevNodes) => prevNodes.filter((node) => node.id !== id));
  }, []);
  
  const exportWorkflow = useCallback(() => {
    const simplifiedWorkflow = nodes.map(({ type, props }) => ({ type, props }));
    const data = JSON.stringify({ workflow: simplifiedWorkflow }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [nodes]);

  return { nodes, isLoaded, addNode, updateNode, removeNode, exportWorkflow, setNodes };
};
