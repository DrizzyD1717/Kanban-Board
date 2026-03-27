import KanbanBoard from "@/components/Kanban/KanbanBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header or Title for the App */}
      <header className="p-8 border-b border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Project Workspace
        </h1>
        <p className="text-gray-500">Day 17: Drag-and-Drop Kanban Board</p>
      </header>

      {/* This is where your Kanban Logic lives */}
      <section className="h-[calc(100vh-120px)]">
        <KanbanBoard />
      </section>
    </main>
  );
}
