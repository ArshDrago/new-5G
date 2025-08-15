"use client";

import { Listbox } from "@headlessui/react";
import { CheckIcon, ChevronsDownIcon } from "lucide-react";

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
        <div className="relative mt-1 z-10 isolate">
          {/* Label */}
          <Listbox.Label className="text-base font-medium text-foreground">{label}</Listbox.Label>

          {/* Trigger Button */}
          <Listbox.Button className="relative w-full mt-2 cursor-default rounded-md bg-white dark:bg-gray-800 py-3 pl-5 pr-12 text-left shadow-sm border border-gray-300 dark:border-gray-600 text-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
            <span className="block truncate">{selectedOption.label}</span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <ChevronsDownIcon className="h-5 w-5 text-muted-foreground" />
            </span>
          </Listbox.Button>

          {/* Dropdown Options - Themed Background */}
          <Listbox.Options
            className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md shadow-lg ring-1 ring-gray-300 dark:ring-gray-600 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xl border border-gray-300 dark:border-gray-600"
          >
            {options.map((option) => (
              <Listbox.Option
                key={option.value}
                value={option.value}
                className={({ active }) =>
                  `relative cursor-default select-none py-3 pl-12 pr-4 transition-colors duration-150 ease-in-out ${
                    active ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white" : "bg-transparent"
                  }`
                }
              >
                {({ selected }) => (
                  <>
                    <span className={`block truncate ${selected ? "font-semibold" : "font-normal"}`}>
                      {option.label}
                    </span>
                    {selected && (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-green-500">
                        <CheckIcon className="h-5 w-5" />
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
