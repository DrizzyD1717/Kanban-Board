"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { ColumnId, Task } from "@/types/kanban";
import TaskCard from "./TaskCard";

interface Props {
  id: ColumnId;
  title: string;
  tasks: Task[];
}

export default function Column({ id, title, tasks }: Props) {
  // 1. Register the column itself as a drop target
  const { setNodeRef } = useDroppable({
    id: id,
  });

  return (
    <div
      ref={setNodeRef} // CRITICAL: This allows dropping into empty space
      className="flex flex-col w-80 bg-gray-100 rounded-xl p-4 min-h-[500px] border border-gray-200 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="font-bold text-gray-700 uppercase text-xs tracking-wider">
          {title}
        </h3>
        <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1">
        {/* 2. SortableContext still needs the task IDs for reordering */}
        <SortableContext
          id={id}
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-3 h-full min-h-[150px]">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}

            {/* Visual cue for empty columns */}
            {tasks.length === 0 && (
              <div className="flex-1 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center p-8">
                <p className="text-gray-400 text-sm italic">Drop here</p>
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}
