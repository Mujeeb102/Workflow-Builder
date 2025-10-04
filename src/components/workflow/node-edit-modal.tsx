'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { WorkflowNode } from '@/lib/types';
import EmailNodeForm from './nodes/email-node-form';
import WaitNodeForm from './nodes/wait-node-form';
import WhatsappNodeForm from './nodes/whatsapp-node-form';
import { Mail, Timer, MessageSquare } from 'lucide-react';

type NodeEditModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  node: WorkflowNode | null;
};

const NODE_ICONS: Record<string, React.ReactNode> = {
  'send-email': <Mail className="h-5 w-5" />,
  'wait-days': <Timer className="h-5 w-5" />,
  'send-whatsapp': <MessageSquare className="h-5 w-5" />,
};

export function NodeEditModal({
  isOpen,
  onOpenChange,
  node,
}: NodeEditModalProps) {
  if (!node) return null;

  const handleClose = () => onOpenChange(false);

  const renderForm = () => {
    switch (node.type) {
      case 'send-email':
        return <EmailNodeForm node={node} onClose={handleClose} />;
      case 'wait-days':
        return <WaitNodeForm node={node} onClose={handleClose} />;
      case 'send-whatsapp':
        return <WhatsappNodeForm node={node} onClose={handleClose} />;
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/10 text-accent">
              {NODE_ICONS[node.type]}
            </div>
            Edit {node.name}
          </DialogTitle>
          <DialogDescription>{node.description}</DialogDescription>
        </DialogHeader>
        <div className="pt-4">{renderForm()}</div>
      </DialogContent>
    </Dialog>
  );
}
