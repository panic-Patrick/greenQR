import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly { value: T; label: string }[];
}

/** Bündig aneinanderliegende Schaltflächen, von denen genau eine aktiv ist. */
export const Segmented = <T extends string>({ label, value, onChange, options }: SegmentedProps<T>) => (
  <ToggleGroup
    variant="outline"
    size="lg"
    spacing={0}
    aria-label={label}
    value={[value]}
    // Ein Klick auf die aktive Option liefert eine leere Auswahl und wird ignoriert
    onValueChange={([next]) => next && onChange(next as T)}
  >
    {options.map((option) => (
      <ToggleGroupItem key={option.value} value={option.value}>
        {option.label}
      </ToggleGroupItem>
    ))}
  </ToggleGroup>
);
