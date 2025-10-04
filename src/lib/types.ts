export type NodeType = 'send-email' | 'wait-days' | 'send-whatsapp';

export type NodeProps = {
  // email
  subject?: string;
  body?: string;
  // wait
  days?: number;
  // whatsapp
  phoneNumber?: string;
  message?: string;
};

export type WorkflowNode = {
  id: string;
  type: NodeType;
  name: string;
  description: string;
  props: NodeProps;
};
