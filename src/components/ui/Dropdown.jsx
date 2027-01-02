import { useRef } from 'react';
import { DropdownMenu } from 'radix-ui';
import { ChevronDown, Funnel, Globe, Check, Shapes } from 'lucide-react';

export default function Dropdown({ label, ariaLabel, options, value, onChange, continentFilter = false }) {
  const active = continentFilter && value !== 'all';
  const triggerRef = useRef(null);
  const interactedOutside = useRef(false);

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger ref={triggerRef} aria-label={ariaLabel}
        className={`btn group h-10 min-h-0 border-base-300 shadow-none font-normal
          ${continentFilter
            ? `btn-square ${active ? 'btn-primary' : 'bg-base-200'} data-[state=open]:bg-primary data-[state=open]:text-primary-content`
            : 'w-24 justify-between bg-base-200 px-3'}`}
      >
        {continentFilter ? <Funnel size={20} /> : (
          <>
            {options.find(option => option.value === value)?.label}
            <ChevronDown className="size-3 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
          </>
        )}
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="bottom" align="end" sideOffset={continentFilter ? 12 : 8} collisionPadding={16} avoidCollisions={false}
          onInteractOutside={function() {interactedOutside.current = true;}}
          onCloseAutoFocus={function(event) {
            event.preventDefault();
            if (!interactedOutside.current) {triggerRef.current?.focus({ preventScroll: true });}
            interactedOutside.current = false;
          }}
          className={`radix-dropdown flex flex-col bg-base-100 border border-base-300 rounded-box p-2 shadow-xl z-60 outline-none overflow-y-auto max-h-[calc(100dvh-10rem)] ${continentFilter ? 'w-56' : 'w-40'}`}
        >
          <DropdownMenu.Label className="flex items-center gap-2 border-b border-base-200 px-3 py-3 text-sm font-semibold">
            {continentFilter ? <Globe size={16} aria-hidden="true" /> : <Shapes size={16} aria-hidden="true" />}
            {label}
          </DropdownMenu.Label>

          <DropdownMenu.RadioGroup value={value} onValueChange={onChange} className="flex flex-col gap-1 pt-2">
            {options.map(option => (
              <DropdownMenu.RadioItem key={option.value} value={option.value}
                className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm cursor-pointer outline-none data-highlighted:bg-base-200 data-[state=checked]:bg-base-200 data-[state=checked]:font-medium"
              >
                {option.label}
                <DropdownMenu.ItemIndicator>
                  <Check size={16} aria-hidden="true" />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}