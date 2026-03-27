"use client";

import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { ColumnId, Task, Column as ColumnType } from "@/types/kanban";
import Column from "./Column";
import TaskCard from "./TaskCard";

// Initial Mock Data
const INITIAL_COLUMNS: ColumnType[] = [
  {
    id: "todo",
    title: "To Do",
    tasks: [
      { id: "1", content: "Design System" },
      { id: "2", content: "API Docs" },
    ],
  },
  {
    id: "doing",
    title: "In Progress",
    tasks: [{ id: "3", content: "Auth Implementation" }],
  },
  { id: "done", title: "Done", tasks: [] },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<ColumnType[]>(INITIAL_COLUMNS);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Find which column a task belongs to
  // Find which column a task or a droppable ID belongs to
  const findColumn = (id: string) => {
    // 1. If the ID is one of our column names (todo, doing, done), return that column
    const column = columns.find((col) => col.id === id);
    if (column) return column;

    // 2. Otherwise, find the column that contains a task with that ID
    return columns.find((col) => col.tasks.some((t) => t.id === id));
  };

  function handleDragStart(event: any) {
    const { active } = event;
    const column = columns.find((col) =>
      col.tasks.some((t) => t.id === active.id),
    );
    const task = column?.tasks.find((t) => t.id === active.id);
    if (task) setActiveTask(task);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeCol = findColumn(active.id as string);
    const overCol = findColumn(over.id as string);

    if (!activeCol || !overCol || activeCol.id === overCol.id) return;

    setColumns((prev) => {
      const activeTasks = [...activeCol.tasks];
      const overTasks = [...overCol.tasks];

      const activeIndex = activeTasks.findIndex((t) => t.id === active.id);
      const [movedTask] = activeTasks.splice(activeIndex, 1);

      overTasks.push(movedTask);

      return prev.map((col) => {
        if (col.id === activeCol.id) return { ...col, tasks: activeTasks };
        if (col.id === overCol.id) return { ...col, tasks: overTasks };
        return col;
      });
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;

    const activeCol = findColumn(active.id as string);
    const overCol = findColumn(over.id as string);

    if (activeCol && overCol && activeCol.id === overCol.id) {
      const activeIndex = activeCol.tasks.findIndex((t) => t.id === active.id);
      const overIndex = activeCol.tasks.findIndex((t) => t.id === over.id);

      if (activeIndex !== overIndex) {
        setColumns((prev) =>
          prev.map((col) =>
            col.id === activeCol.id
              ? { ...col, tasks: arrayMove(col.tasks, activeIndex, overIndex) }
              : col,
          ),
        );
      }
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners} // This works best for grid/column layouts
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 p-10 overflow-x-auto min-h-screen bg-gray-50">
        {columns.map((col) => (
          <Column
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={col.tasks}
          />
        ))}
      </div>

      {/* This makes the task follow the mouse smoothly while dragging */}
      <DragOverlay
        dropAnimation={{
          sideEffects: defaultDropAnimationSideEffects({
            styles: { active: { opacity: "0.5" } },
          }),
        }}
      >
        {activeTask ? <TaskCard task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
