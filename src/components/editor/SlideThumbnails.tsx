import React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { SlideData } from "../../types/carousel";
import { Plus, Copy, Trash2, GripVertical, ChevronUp, ChevronDown, Layers } from "lucide-react";

interface SortableSlideProps {
  slide: SlideData;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onDuplicate: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
  onMoveUp: (e: React.MouseEvent) => void;
  onMoveDown: (e: React.MouseEvent) => void;
  isFirst: boolean;
  isLast: boolean;
}

const SortableSlide: React.FC<SortableSlideProps> = ({
  slide,
  index,
  isSelected,
  onSelect,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: slide.id
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1
  };

  const isDark = slide.theme === "dark";

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group rounded-md border transition-all cursor-pointer select-none ${
        isSelected
          ? "border-[#A8541C] ring-2 ring-[#A8541C]/35 bg-white shadow-md"
          : "border-stone-200 hover:border-stone-400 bg-white hover:shadow-sm"
      }`}
      onClick={onSelect}
    >
      <div className="p-2.5">
        {/* Top metadata row: number and layout */}
        <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 mb-1.5">
          <div className="flex items-center gap-1.5 font-bold">
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                isSelected ? "bg-[#A8541C] text-white" : "bg-stone-100 text-stone-700"
              }`}
            >
              {index + 1}
            </span>
            <span className="truncate max-w-[90px] uppercase tracking-wider text-[9px] text-[#A8541C]">
              {slide.layout.replace("content_", "").replace("cover_", "")}
            </span>
          </div>

          {/* Drag grip handle */}
          <button
            {...attributes}
            {...listeners}
            title="Drag to reorder slide"
            onClick={(e) => e.stopPropagation()}
            className="p-1 rounded text-stone-400 hover:text-stone-700 cursor-grab active:cursor-grabbing hover:bg-stone-100 transition-colors"
          >
            <GripVertical size={13} />
          </button>
        </div>

        {/* Slide Thumbnail Preview Container (4:5 Aspect Ratio) */}
        <div
          className={`w-full aspect-[4/5] rounded p-3 flex flex-col justify-between overflow-hidden relative shadow-inner border ${
            isDark
              ? "bg-[#1A1612] text-[#FBF8F1] border-stone-800"
              : slide.theme === "sand-2"
              ? "bg-[#F5F0E6] text-[#1A1612] border-stone-200"
              : slide.theme === "sand-3"
              ? "bg-[#EDE5D3] text-[#1A1612] border-stone-200"
              : "bg-[#FBF8F1] text-[#1A1612] border-stone-200"
          }`}
        >
          {/* Header watermark */}
          <div className="flex justify-between items-center text-[7px] font-mono opacity-60">
            <span>SAPGRAIN</span>
            <span>#{String(index + 1).padStart(2, "0")}</span>
          </div>

          {/* Headline preview text */}
          <div className="my-auto">
            <p className="font-display text-[10px] leading-snug line-clamp-3 font-normal">
              {slide.headline || "Untitled Slide"}
            </p>
            {slide.highlight && (
              <span className="inline-block text-[8px] text-[#A8541C] italic font-serif mt-0.5 truncate max-w-full">
                ★ {slide.highlight}
              </span>
            )}
          </div>

          {/* Bottom tag */}
          <div className="flex justify-between items-center text-[7px] font-mono opacity-50">
            <span>{slide.images?.length ? "PHOTO" : "TYPE"}</span>
            <span>1080×1350</span>
          </div>
        </div>

        {/* Action Toolbar on hover / selection */}
        <div className="mt-2 pt-1.5 border-t border-stone-100 flex items-center justify-between text-stone-500">
          <div className="flex items-center gap-1">
            <button
              onClick={onMoveUp}
              disabled={isFirst}
              title="Move slide up"
              className="p-1 rounded hover:bg-stone-100 hover:text-stone-900 disabled:opacity-20 transition-colors"
            >
              <ChevronUp size={13} />
            </button>
            <button
              onClick={onMoveDown}
              disabled={isLast}
              title="Move slide down"
              className="p-1 rounded hover:bg-stone-100 hover:text-stone-900 disabled:opacity-20 transition-colors"
            >
              <ChevronDown size={13} />
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onDuplicate}
              title="Duplicate slide"
              className="p-1 rounded hover:bg-stone-100 hover:text-[#A8541C] transition-colors"
            >
              <Copy size={13} />
            </button>
            <button
              onClick={onDelete}
              title="Delete slide"
              className="p-1 rounded hover:bg-red-50 hover:text-red-700 transition-colors"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SlideThumbnailsProps {
  slides: SlideData[];
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onReorderSlides: (newSlides: SlideData[]) => void;
  onAddSlide: () => void;
  onDuplicateSlide: (index: number) => void;
  onDeleteSlide: (index: number) => void;
}

export const SlideThumbnails: React.FC<SlideThumbnailsProps> = ({
  slides,
  activeSlideIndex,
  onSelectSlide,
  onReorderSlides,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = slides.findIndex((s) => s.id === active.id);
      const newIndex = slides.findIndex((s) => s.id === over.id);
      const updated = arrayMove(slides, oldIndex, newIndex).map((s, idx) => ({
        ...s,
        slideIndex: idx + 1
      }));
      onReorderSlides(updated);
      onSelectSlide(newIndex);
    }
  };

  const handleMove = (fromIndex: number, toIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (toIndex < 0 || toIndex >= slides.length) return;
    const updated = arrayMove(slides, fromIndex, toIndex).map((s, idx) => ({
      ...s,
      slideIndex: idx + 1
    }));
    onReorderSlides(updated);
    onSelectSlide(toIndex);
  };

  return (
    <aside className="w-64 bg-white border-r border-stone-200 flex flex-col h-full select-none z-20 flex-shrink-0 shadow-sm">
      {/* Sidebar Header */}
      <div className="p-3.5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
        <div className="flex items-center gap-2">
          <Layers size={15} className="text-[#A8541C]" />
          <span className="text-xs font-mono uppercase tracking-wider font-semibold text-stone-800">
            Slides ({slides.length})
          </span>
        </div>
        <button
          onClick={onAddSlide}
          className="flex items-center gap-1 px-2.5 py-1 bg-[#A8541C] text-white hover:bg-[#8D421A] text-[11px] font-mono uppercase tracking-wider font-semibold rounded shadow-xs transition-colors"
          title="Add new slide from layout library"
        >
          <Plus size={13} />
          <span>Add</span>
        </button>
      </div>

      {/* Vertical Sortable Slides List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-stone-100/50 scrollbar-thin">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={slides.map((s) => s.id)} strategy={verticalListSortingStrategy}>
            {slides.map((slide, index) => (
              <SortableSlide
                key={slide.id}
                slide={slide}
                index={index}
                isSelected={index === activeSlideIndex}
                onSelect={() => onSelectSlide(index)}
                onDuplicate={(e) => {
                  e.stopPropagation();
                  onDuplicateSlide(index);
                }}
                onDelete={(e) => {
                  e.stopPropagation();
                  onDeleteSlide(index);
                }}
                onMoveUp={(e) => handleMove(index, index - 1, e)}
                onMoveDown={(e) => handleMove(index, index + 1, e)}
                isFirst={index === 0}
                isLast={index === slides.length - 1}
              />
            ))}
          </SortableContext>
        </DndContext>

        {/* Bottom Add Slide Button */}
        <button
          onClick={onAddSlide}
          className="w-full py-4 border-2 border-dashed border-stone-300 hover:border-[#A8541C] rounded-md bg-white hover:bg-[#FBF8F1] transition-all flex flex-col items-center justify-center gap-1.5 text-stone-500 hover:text-[#A8541C] group"
        >
          <div className="w-8 h-8 rounded-full bg-stone-100 group-hover:bg-[#A8541C] group-hover:text-white flex items-center justify-center transition-colors">
            <Plus size={16} />
          </div>
          <span className="text-xs font-mono uppercase tracking-wider font-semibold">
            Insert Slide
          </span>
          <span className="text-[10px] text-stone-400">
            From Layout Library
          </span>
        </button>
      </div>
    </aside>
  );
};
