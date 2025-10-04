import { ScrollArea } from '../ui/scroll-area';
import { NodePaletteItem } from './node-palette-item';
import { Mail, Timer, MessageSquare } from 'lucide-react';
import { Separator } from '../ui/separator';

export function Sidebar() {
  return (
    <aside className="hidden h-full w-72 flex-col border-r bg-card p-4 md:flex">
      <h2 className="mb-4 text-lg font-semibold tracking-tight font-headline">
        Blocks
      </h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Drag and drop blocks onto the canvas to build your workflow.
      </p>
      <Separator className="mb-4" />
      <ScrollArea>
        <div className="grid gap-4">
          <NodePaletteItem
            type="send-email"
            name="Send Email"
            icon={<Mail className="h-5 w-5" />}
          />
          <NodePaletteItem
            type="wait-days"
            name="Wait"
            icon={<Timer className="h-5 w-5" />}
          />
          <NodePaletteItem
            type="send-whatsapp"
            name="Send WhatsApp"
            icon={<MessageSquare className="h-5 w-5" />}
          />
        </div>
      </ScrollArea>
    </aside>
  );
}
