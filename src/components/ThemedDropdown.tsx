"use client";

import { Listbox } from "@headlessui/react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { Fragment } from "react";

interface Option {
  value: string;
  label: string;
}

interface ThemedDropdownProps {
  label: string;
  options: Option[];
  selected: string;
  onChange: (value: string) => void;
}

export default function ThemedDropdown({
  label,
  options,
  selected,
  onChange,
}: ThemedDropdownProps) {
  const selectedOption = options.find((opt) => opt.value === selected) || options[0];

  return (
    <div className="w-full mt-3">
      <Listbox value={selected} onChange={onChange}>
        <Listbox.Label className="text-sm font-medium text-foreground">{label}</Listbox.Label>

        <div className="relative mt-1 z-10 isolate">
          {/* Trigger */}
          <Listbox.Button className="relative w-full cursor-default rounded-md bg-muted py-2 pl-4 pr-10 text-left shadow-sm border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring sm:text-sm">
            <span className="block truncate">{selectedOption.label}</span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <ChevronsUpDownIcon className="h-4 w-4 text-muted-foreground" />
            </span>
          </Listbox.Button>

          {/* Options */}
          <Listbox.Options
            className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md bg-popover py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
          >
            {options.map((option) => (
              <Listbox.Option
                key={option.value}
                value={option.value}
                className={({ active }) =>
                  `relative cursor-default select-none py-2 pl-10 pr-4 ${
                    active ? "bg-accent text-accent-foreground" : "text-foreground"
                  }`
                }
              >
                {({ selected }) => (
                  <>
                    <span className={`block truncate ${selected ? "font-medium" : "font-normal"}`}>
                      {option.label}
                    </span>
                    {selected && (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-green-500">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                    )}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>
    </div>
  );
}
