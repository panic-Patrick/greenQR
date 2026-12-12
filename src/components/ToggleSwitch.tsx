import { Switch } from '@/components/ui/switch';

interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: (isOn: boolean) => void;
  leftLabel: string;
  rightLabel: string;
  'aria-label': string;
}

const activeClass = 'font-medium text-green-400';
const inactiveClass = 'text-muted-foreground';

export const ToggleSwitch = ({
  isOn,
  onToggle,
  leftLabel,
  rightLabel,
  'aria-label': ariaLabel,
}: ToggleSwitchProps) => (
  <div className="flex items-center justify-center gap-2 text-sm">
    <span className={isOn ? inactiveClass : activeClass}>{leftLabel}</span>
    <Switch checked={isOn} onCheckedChange={onToggle} aria-label={ariaLabel} />
    <span className={isOn ? activeClass : inactiveClass}>{rightLabel}</span>
  </div>
);
