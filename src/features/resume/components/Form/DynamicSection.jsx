import React from "react";
import Card from "@/shared/components/Card";
import Button from "@/shared/components/Button";

const DynamicSection = ({
  title,
  icon,
  items,
  onAdd,
  onRemove,
  addButtonLabel,
  renderItem,
}) => {
  return (
    <Card title={title} icon={icon}>
      <div className="flex flex-col gap-5">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-[#1e2532] border border-slate-700/50 rounded-2xl p-6 relative group transition-all"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 text-blue-400 font-medium text-xs uppercase tracking-wider">
                <span className="text-[10px]">▼</span> New {title}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemove(index)}
                className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg min-w-0"
                title="Remove item"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </Button>
            </div>

            {renderItem(item, index)}
          </div>
        ))}

        <Button
          variant="dashed"
          onClick={onAdd}
          leftIcon={<span className="text-xl">+</span>}
          className="mt-2"
        >
          {addButtonLabel}
        </Button>
      </div>
    </Card>
  );
};

export default DynamicSection;
