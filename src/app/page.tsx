import Header from "@/components/header";
import Canvas from "@/components/workflow/canvas";
import { Sidebar } from "@/components/workflow/sidebar";
import { WorkflowProvider } from "@/components/workflow/workflow-provider";

export default function Home() {
  return (
    <WorkflowProvider>
      <div className="flex h-screen w-full flex-col bg-background">
        <Header />
        <main className="flex flex-1 overflow-hidden">
          <Sidebar />
          <Canvas />
        </main>
      </div>
    </WorkflowProvider>
  );
}
