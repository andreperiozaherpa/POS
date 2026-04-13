'use client';

import { useState, useEffect } from 'react';
import Masonry from 'react-masonry-css';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

interface SortableCardProps {
  id: string;
  children: React.ReactNode;
}

function SortableCard({ id, children }: SortableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative group"
      {...attributes}
    >
      <div
        {...listeners}
        className="absolute top-3 right-3 z-10 p-1.5 rounded-lg cursor-grab opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white shadow-sm border border-slate-200"
      >
        <GripVertical size={14} className="text-slate-500" />
      </div>
      {children}
    </div>
  );
}

interface MasonryDashboardProps {
  children: React.ReactNode[];
  fullWidthIndices?: number[];
}

const breakpointColumns = {
  default: 4,
  1280: 3,
  1024: 2,
  640: 1,
};

export function MasonryDashboard({ children, fullWidthIndices = [] }: MasonryDashboardProps) {
  const [items, setItems] = useState(children.map((_, i) => `item-${i}`));

  useEffect(() => {
    setItems(children.map((_, i) => `item-${i}`));
  }, [children.length]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // Filter out null/undefined children and fullWidthIndices that are out of bounds
  const validChildren = children.filter((child): child is React.ReactNode => child !== null && child !== undefined);
  const validFullWidthIndices = fullWidthIndices.filter(i => i < validChildren.length);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((itemId, index) => {
            if (index >= validChildren.length) return null;
            const isFullWidth = validFullWidthIndices.includes(index);
            
            return (
              <div 
                key={itemId} 
                className={isFullWidth ? 'md:col-span-2 lg:col-span-2 xl:col-span-2' : ''}
              >
                <SortableCard id={itemId}>
                  {validChildren[index]}
                </SortableCard>
              </div>
            );
          })}
        </div>
      </SortableContext>
    </DndContext>
  );
}
