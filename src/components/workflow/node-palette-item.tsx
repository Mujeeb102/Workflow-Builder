'use client';

import type { NodeType } from '@/lib/types';
import { Card, CardHeader, CardTitle } from '../ui/card';

type NodePaletteItemProps = {
  type: NodeType;
  name: string;
  icon: React.ReactNode;
};

export function NodePaletteItem({ type, name, icon }: NodePaletteItemProps) {
  const onDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <Card
      draggable
      onDragStart={onDragStart}
      className="cursor-grab select-none border-dashed transition-shadow hover:shadow-lg active:cursor-grabbing"
    >
      <CardHeader className="flex flex-row items-center justify-start gap-4 p-4">
        <div className="text-accent">{icon}</div>
        <CardTitle className="text-sm font-medium">{name}</CardTitle>
      </CardHeader>
    </Card>
  );
}
