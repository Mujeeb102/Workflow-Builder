'use client';
import { useState } from 'react';
import type { WorkflowNode } from '@/lib/types';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../ui/card';
import { Button } from '../ui/button';
import {
  Mail,
  Timer,
  MessageSquare,
  Trash2,
  Pencil,
} from 'lucide-react';
import { useWorkflowContext } from './workflow-provider';
import { NodeEditModal } from './node-edit-modal';

const NODE_ICONS: Record<string, React.ReactNode> = {
  'send-email': <Mail className="h-5 w-5" />,
  'wait-days': <Timer className="h-5 w-5" />,
  'send-whatsapp': <MessageSquare className="h-5 w-5" />,
};

type CanvasNodeProps = {
  node: WorkflowNode;
};

export function CanvasNode({ node }: CanvasNodeProps) {
  const { removeNode } = useWorkflowContext();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const renderPropsPreview = () => {
    switch (node.type) {
      case 'send-email':
        return (
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="truncate">
              <span className="font-semibold text-foreground">Subject:</span>{' '}
              {node.props.subject}
            </p>
            <p className="line-clamp-2">
              <span className="font-semibold text-foreground">Body:</span>{' '}
              {node.props.body}
            </p>
          </div>
        );
      case 'wait-days':
        return (
          <p className="text-sm">
            Wait for{' '}
            <span className="font-semibold text-foreground">
              {node.props.days}
            </span>{' '}
            day(s)
          </p>
        );
      case 'send-whatsapp':
        return (
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="truncate">
              <span className="font-semibold text-foreground">To:</span>{' '}
              {node.props.phoneNumber}
            </p>
            <p className="line-clamp-2">
              <span className="font-semibold text-foreground">Message:</span>{' '}
              {node.props.message}
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div>
        <Card className="group/node relative transition-shadow hover:shadow-lg">
          <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover/node:opacity-100">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setIsEditModalOpen(true)}
              aria-label="Edit node"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-destructive hover:text-destructive"
              onClick={() => removeNode(node.id)}
              aria-label="Delete node"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          <CardHeader className="flex flex-row items-start gap-4 space-y-0 pr-24">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              {NODE_ICONS[node.type]}
            </div>
            <div className="flex-1">
              <CardTitle>{node.name}</CardTitle>
              <CardDescription>{node.description}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>{renderPropsPreview()}</CardContent>
        </Card>
      </div>
      <NodeEditModal
        isOpen={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        node={node}
      />
    </>
  );
}
