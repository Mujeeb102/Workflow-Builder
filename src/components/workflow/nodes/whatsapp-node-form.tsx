'use client';
import { useWorkflowContext } from '../workflow-provider';
import type { WorkflowNode } from '@/lib/types';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

type WhatsappNodeFormProps = {
  node: WorkflowNode;
  onClose: () => void;
};

export default function WhatsappNodeForm({
  node,
  onClose,
}: WhatsappNodeFormProps) {
  const { updateNode } = useWorkflowContext();
  const [phoneNumber, setPhoneNumber] = useState(node.props.phoneNumber || '');
  const [message, setMessage] = useState(node.props.message || '');

  const handleSave = () => {
    updateNode(node.id, { phoneNumber, message });
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`phoneNumber-${node.id}`}>Phone Number</Label>
        <Input
          id={`phoneNumber-${node.id}`}
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="e.g., +15551234567"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`message-${node.id}`}>
          <span>Message</span>
        </Label>
        <Textarea
          id={`message-${node.id}`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your WhatsApp message here..."
          rows={4}
        />
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save</Button>
      </DialogFooter>
    </div>
  );
}
