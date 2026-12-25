import type { SelectHTMLAttributes } from "react";

type DropdownOption = {
  label: string;
  value: string;
};

type DropdownProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "children"
> & {
  options: DropdownOption[];
};

export function Dropdown({ options, ...selectProps }: DropdownProps) {
  const optionElements = options.map((option) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  ));

  return (
    <span className="dropdown-control">
      <select className="dropdown-control-select" {...selectProps}>
        {optionElements}
      </select>
      <span className="dropdown-control-chevron" aria-hidden="true" />
    </span>
  );
}
