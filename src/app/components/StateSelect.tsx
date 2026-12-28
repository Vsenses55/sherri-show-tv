import * as Select from "@radix-ui/react-select";
import svgPaths from "@/imports/svg-kcux0t07yk";

const ALL = "all";

interface StateSelectProps {
  states: string[];
  /** null means every state */
  value: string | null;
  onChange: (state: string | null) => void;
}

const ITEM =
  "font-['Inter:Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#222] capitalize px-[18px] py-[8px] cursor-pointer outline-none select-none data-[highlighted]:bg-[#e4fafc] data-[state=checked]:font-['Inter:Bold',sans-serif] data-[state=checked]:font-bold";

/** The design system's neutral dropdown, including its dark open state. */
export function StateSelect({ states, value, onChange }: StateSelectProps) {
  return (
    <Select.Root value={value ?? ALL} onValueChange={(next) => onChange(next === ALL ? null : next)}>
      <Select.Trigger
        aria-label="Filter by state"
        className="group flex items-center justify-between gap-[12px] w-full sm:w-[240px] h-[50px] px-[18px] rounded-[4px] border border-[#d3d3d3] bg-[#f4f4f4] text-[#222] hover:bg-[#e4fafc] data-[state=open]:bg-[#032a36] data-[state=open]:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#222] focus-visible:ring-offset-2"
      >
        <span className="font-['Inter:Black',sans-serif] font-black text-[14px] leading-[16px] uppercase truncate">
          {value ?? "State"}
        </span>
        <svg
          aria-hidden="true"
          className="block shrink-0 w-[16.631px] h-[10.471px] rotate-180 group-data-[state=open]:rotate-0 text-[#fe3b84] group-data-[state=open]:text-white"
          fill="none"
          viewBox="0 0 16.631 10.4706"
        >
          <path d={svgPaths.p72f4800} fill="currentColor" />
        </svg>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={4}
          className="z-50 w-(--radix-select-trigger-width) max-h-[min(360px,var(--radix-select-content-available-height))] overflow-hidden rounded-[4px] border border-[#d3d3d3] bg-white shadow-[0px_0px_50px_0px_rgba(0,0,0,0.15)]"
        >
          <Select.Viewport className="py-[8px]">
            <Select.Item value={ALL} className={ITEM}>
              <Select.ItemText>All states</Select.ItemText>
            </Select.Item>
            {states.map((state) => (
              <Select.Item key={state} value={state} className={ITEM}>
                <Select.ItemText>{state.toLowerCase()}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
