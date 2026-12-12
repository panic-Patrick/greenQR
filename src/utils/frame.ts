import type { FrameSettings } from '@lglab/react-qr-code';
import type { QRFrame } from '@/types/qr';

/** Bei diesen Rahmen liegt der Code auf der Rahmenfarbe und braucht immer einen eigenen Hintergrund. */
export const isFilledFrame = ({ style }: QRFrame): boolean =>
  style === 'banner-bottom' || style === 'banner-top' || style === 'ticket';

export const toFrameSettings = ({ style, text, color }: QRFrame): FrameSettings | undefined =>
  style === 'none' ? undefined : { style, text: text.trim(), color };
