"use client";
import { useWorkflowContext } from "../workflow-provider";
import type { WorkflowNode } from "@/lib/types";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type EmailNodeFormProps = {
  node: WorkflowNode;
  onClose: () => void;
};

export default function EmailNodeForm({ node, onClose }: EmailNodeFormProps) {
  const { updateNode } = useWorkflowContext();
  const [subject, setSubject] = useState(node.props.subject || "");
  const [body, setBody] = useState(node.props.body || "");

  const handleSave = () => {
    updateNode(node.id, { subject, body });
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`subject-${node.id}`}>Subject</Label>
        <Input
          id={`subject-${node.id}`}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Enter email subject"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`body-${node.id}`}>
          <span>Body</span>
        </Label>
        <Textarea
          id={`body-${node.id}`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your email content here..."
          rows={5}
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
