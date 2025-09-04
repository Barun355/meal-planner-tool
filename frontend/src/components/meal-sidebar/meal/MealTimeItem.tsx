import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Clock, Edit2, Trash2, Check, X } from 'lucide-react';
import type { MealTimeType } from '@/types/meal';
import { getTimeColor, replaceSymbol } from '@/lib/utils';

interface MealTimeItemProps {
  meal: MealTimeType;
  onUpdate: (id: string, name: string, time: string) => void;
  onDelete: (id: string) => void;
}

function MealTimeItem({ meal, onUpdate, onDelete }: MealTimeItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(meal.name);
  const [editTime, setEditTime] = useState(meal.time);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: meal.name });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleSave = () => {
    if (editName.trim() && editTime.trim()) {
      onUpdate(meal.name, replaceSymbol(editName.trim(), "lower", " ", "-"), editTime);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(meal.name);
    setEditTime(meal.time);
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-white rounded-lg shadow-sm border border-gray-200 transition-all duration-200 ${
        isDragging ? 'shadow-lg scale-105 rotate-2' : 'hover:shadow-md'
      }`}
    >
      <div className="px-4 py-1 flex items-center gap-3">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 transition-colors p-1 rounded"
        >
          <GripVertical size={20} />
        </button>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={replaceSymbol(editName, "capitalize", "-", " ")}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Meal name"
              />
              <input
                type="time"
                value={replaceSymbol(editTime, "capitalize", "-", " ")}
                onChange={(e) => setEditTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          ) : (
            <div className="space-y-1">
              <h3 className="font-medium text-gray-900 capitalize">
                {replaceSymbol(meal.name, "capitalize", "-", " ")}
              </h3>
              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${getTimeColor(meal.time)}`}>
                <Clock size={14} />
                {meal.time}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center items-center gap-1">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors"
              >
                <Check size={16} />
              </button>
              <button
                onClick={handleCancel}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
              >
                <X size={16} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => onDelete(meal.name)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


export default MealTimeItem;