"use client"

import type { Filter } from "@/lib/taskModel"

type FilterBarProps = {
    current: Filter;
    onChange : ( filter: Filter) => void;
}

export function  FilterBar( {current, onChange} : FilterBarProps) {
    const filters: Filter[] = ["all", "active", "completed"];

    return (
        <div className="flex gap-2 mb-3">
            {filters.map(filter => 
                <button key={filter} onClick={ () => onChange(filter)} className={`px-3 py-1 obrder text-sm ${current === filter ? "bg-black text-white" : "" }`}>
                    {filter[0].toUpperCase() + filter.slice(1)}
                </button>
            )}

        </div>
    )
}