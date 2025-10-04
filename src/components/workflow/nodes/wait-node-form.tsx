'use client';
import { useWorkflowContext } from '../workflow-provider';
import type { WorkflowNode } from '@/lib/types';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

type WaitNodeFormProps = {
  node: WorkflowNode;
  onClose: () => void;
};

export default function WaitNodeForm({ node, onClose }: WaitNodeFormProps) {
  const { updateNode } = useWorkflowContext();
  const [days, setDays] = useState(node.props.days || 0);

  const handleSave = () => {
    updateNode(node.id, { days });
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`days-${node.id}`}>Days to wait</Label>
        <div className="flex items-center gap-2">
          <Input
            id={`days-${node.id}`}
            type="number"
            min="0"
            value={days}
            onChange={(e) => setDays(parseInt(e.target.value, 10) || 0)}
            className="w-32"
          />
          <span>days</span>
        </div>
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
