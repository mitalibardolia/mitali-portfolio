'use client';

import {Radio as RadioPrimitive} from '@base-ui/react/radio';
import {RadioGroup as RadioGroupPrimitive} from '@base-ui/react/radio-group';
import {cva, type VariantProps} from 'class-variance-authority';
import {LayoutGroup, motion, useReducedMotion} from 'framer-motion';
import {createContext, useContext, useId, useState} from 'react';
import {mergeClass} from '@/lib/lime/utils';

// A short row of exclusive options that sets a value: Grid or List, Weekly or Monthly, 9:16 or 16:9. The
// chosen segment is a white pill lifted off the grey track that glides smoothly between options.

const trackVariants = cva('isolate inline-flex w-fit max-w-full items-stretch gap-0.5 overflow-x-auto rounded-control bg-surface-2 p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', {
  variants: {
    size: {sm: 'h-(--control-sm)', md: 'h-(--control-md)'},
    fill: {true: 'flex w-full *:flex-1', false: ''},
  },
  defaultVariants: {size: 'sm', fill: false},
});

const INDICATOR_TRANSITION = {duration: 0.26, ease: [0.16, 1, 0.3, 1]} as const;

interface SegmentedContextValue {
  groupId: string;
  size: 'sm' | 'md';
  activeValue: unknown;
}

const SegmentedContext = createContext<SegmentedContextValue>({groupId: '', size: 'sm', activeValue: undefined});

type SegmentedProps = Omit<RadioGroupPrimitive.Props, 'onValueChange'> & VariantProps<typeof trackVariants> & {
  onValueChange?: (value: string) => void;
};

function Segmented({className, size = 'sm', fill, value, defaultValue, onValueChange, children, ...props}: SegmentedProps) {
  const groupId = useId();
  const [uncontrolledValue, setUncontrolledValue] = useState<unknown>(defaultValue);
  const activeValue = value !== undefined ? value : uncontrolledValue;

  return (
    <SegmentedContext.Provider value={{groupId, size: size ?? 'sm', activeValue}}>
      <LayoutGroup id={groupId}>
        <RadioGroupPrimitive
          data-slot="segmented"
          value={value}
          defaultValue={defaultValue}
          onValueChange={next => {
            if (value === undefined) setUncontrolledValue(next);
            onValueChange?.(next as string);
          }}
          className={mergeClass(trackVariants({size, fill}), className)}
          {...props}
        >
          {children}
        </RadioGroupPrimitive>
      </LayoutGroup>
    </SegmentedContext.Provider>
  );
}

function SegmentedItem({className, children, ...props}: RadioPrimitive.Root.Props) {
  const {groupId, size, activeValue} = useContext(SegmentedContext);
  const reducedMotion = useReducedMotion();
  const isActive = activeValue !== undefined && props.value === activeValue;

  return (
    <RadioPrimitive.Root
      data-slot="segmented-item"
      className={mergeClass([
        'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-control px-3 font-medium whitespace-nowrap text-fg-2 select-none',
        'transition-colors duration-(--dur-fast) ease-out',
        'hover:not-data-disabled:not-data-checked:text-fg data-checked:text-fg',
        'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
        size === 'sm' ? 'text-xs' : 'text-sm',
      ], className)}
      {...props}
    >
      {isActive && (
        <motion.span
          layoutId={`segmented-active-pill-${groupId}`}
          aria-hidden="true"
          transition={reducedMotion ? {duration: 0.01} : INDICATOR_TRANSITION}
          className="pointer-events-none absolute inset-0 rounded-control bg-raised border border-line"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">{children}</span>
    </RadioPrimitive.Root>
  );
}

export {Segmented, SegmentedItem, trackVariants};
