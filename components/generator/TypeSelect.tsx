"use client";

import { ChevronDownIcon } from "@/components/ui/icons";
import { getTextType, TEXT_TYPE_IDS, type TextTypeId } from "@/lib/text-types";

type TypeSelectProps = {
  value: TextTypeId;
  onChange: (value: TextTypeId) => void;
};

export default function TypeSelect({ value, onChange }: TypeSelectProps) {
  const activeType = getTextType(value);

  return (
    <div>
      <label htmlFor="text-type" className="field-label">
        Tipo de texto
      </label>

      <div className="relative">
        <select
          id="text-type"
          value={value}
          onChange={(event) => onChange(event.target.value as TextTypeId)}
          className="field-input appearance-none pr-10"
        >
          {TEXT_TYPE_IDS.map((typeId) => (
            <option key={typeId} value={typeId} className="bg-zinc-900">
              {getTextType(typeId).label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
      </div>

      <p className="mt-2 text-xs leading-relaxed text-zinc-500">
        {activeType.description}
      </p>
    </div>
  );
}
