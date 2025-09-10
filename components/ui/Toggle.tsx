
import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  srLabel: string;
  IconOn: React.ElementType;
  IconOff: React.ElementType;
}

const Toggle: React.FC<ToggleProps> = ({ checked, onChange, srLabel, IconOn, IconOff }) => {
  return (
    <button
      type="button"
      className={`${
        checked ? 'bg-brand-orange' : 'bg-gray-200 dark:bg-gray-700'
      } relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-brand-dark focus:ring-brand-orange`}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span className="sr-only">{srLabel}</span>
      <span
        className={`${
          checked ? 'translate-x-5' : 'translate-x-0'
        } pointer-events-none relative inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
      >
        <span
          className={`${
            checked ? 'opacity-0 ease-out duration-100' : 'opacity-100 ease-in duration-200'
          } absolute inset-0 h-full w-full flex items-center justify-center transition-opacity`}
          aria-hidden="true"
        >
          <IconOff className="h-4 w-4 text-brand-orange" />
        </span>
        <span
          className={`${
            checked ? 'opacity-100 ease-in duration-200' : 'opacity-0 ease-out duration-100'
          } absolute inset-0 h-full w-full flex items-center justify-center transition-opacity`}
          aria-hidden="true"
        >
          <IconOn className="h-4 w-4 text-brand-orange" />
        </span>
      </span>
    </button>
  );
};

export default Toggle;