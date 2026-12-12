import type { ComponentProps } from 'react';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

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
  <Field data-invalid={!!error}>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Input
      id={id}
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
    <Textarea id={id} onChange={(e) => onValueChange(e.target.value)} {...props} />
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
      <SelectTrigger id={id}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  </Field>
);
