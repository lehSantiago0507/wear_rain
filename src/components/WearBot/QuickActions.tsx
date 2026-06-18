import React from "react";

interface ActionItem {
  label: string;
  value: string;
}

interface QuickActionsProps {
  actions: (ActionItem | string)[];
  onSelect: (value: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ actions, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2.5 my-2 justify-start animate-fadeIn">
      {actions.map((action, idx) => {
        const label = typeof action === "string" ? action : action.label;
        const value = typeof action === "string" ? action : action.value;

        return (
          <button
            key={idx}
            onClick={() => onSelect(value)}
            className="px-4 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-200 hover:border-gray-800 hover:text-gray-900 rounded-full transition-all duration-200 shadow-sm active:scale-95 font-sans cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default QuickActions;
