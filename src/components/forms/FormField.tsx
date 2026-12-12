import type { ComponentProps } from 'react';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export const controlClass = 'h-12 px-4 md:text-base';

interface BaseProps {
  id: string;
  label: string;
}

type ControlProps<T extends 'input' | 'textarea'> = Omit<ComponentProps<T>, 'id' | 'onChange'> &
  BaseProps & { onValueChange: (value: string) => void };

export const TextField = ({
  id,
  label,
  error,
  onValueChange,
  ...props
}: ControlProps<'input'> & { error?: string }) => (
  <Field>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Input
      id={id}
      className={controlClass}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      onChange={(e) => onValueChange(e.target.value)}
      {...props}
    />
    <FieldError id={`${id}-error`}>{error}</FieldError>
  </Field>
);

export const TextareaField = ({ id, label, onValueChange, ...props }: ControlProps<'textarea'>) => (
  <Field>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Textarea
      id={id}
      className="min-h-24 px-4 py-3 md:text-base"
      onChange={(e) => onValueChange(e.target.value)}
      {...props}
    />
  </Field>
);

interface SelectFieldProps<T extends string> extends BaseProps {
  value: T;
  onValueChange: (value: T) => void;
  items: { value: T; label: string }[];
}

export const SelectField = <T extends string>({ id, label, value, onValueChange, items }: SelectFieldProps<T>) => (
  <Field>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Select items={items} value={value} onValueChange={(next) => next && onValueChange(next)}>
      <SelectTrigger id={id} className="w-full px-4 text-base data-[size=default]:h-12">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value} className="py-2">
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </Field>
);
