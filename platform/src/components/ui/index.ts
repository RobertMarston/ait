// Scaffold design-system component kit. Token-backed, theme-aware, tenant-ready.
export { Button } from "./Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./Button";

export { Card, CardLabel } from "./Card";
export type { CardProps, CardLabelProps } from "./Card";

export { ProgressBar } from "./ProgressBar";
export type { ProgressBarProps, ProgressTone, ProgressSize } from "./ProgressBar";

export { ScoreDial } from "./ScoreDial";
export type { ScoreDialProps } from "./ScoreDial";

export { CountUp } from "./CountUp";
export type { CountUpProps } from "./CountUp";

export { BlueprintStamp } from "./BlueprintStamp";
export type { BlueprintStampProps } from "./BlueprintStamp";

export { useAmbientMotion } from "./useAmbientMotion";

export { StreakChip } from "./StreakChip";
export type { StreakChipProps } from "./StreakChip";

export { Badge } from "./Badge";
export type { BadgeProps, BadgeState, BadgeTone } from "./Badge";

export {
  Toast,
  ToastProvider,
  useToast,
} from "./Toast";
export type { ToastProps, ToastTone, ToastOptions } from "./Toast";

export { TextInput, Textarea } from "./Input";
export type { TextInputProps, TextareaProps } from "./Input";

export { Option, OptionGroup } from "./Option";
export type { OptionProps, OptionGroupProps, OptionFeedback } from "./Option";

export { TokenChip, TokenChips } from "./TokenChip";
export type { TokenChipProps, TokenChipsProps } from "./TokenChip";

export { Header } from "./Header";
export type { HeaderProps } from "./Header";

export { TeamBuildPanel, BUILD_STAGES } from "./TeamBuildPanel";
export type { TeamBuildPanelProps } from "./TeamBuildPanel";

export { ThemeToggle, THEME_STORAGE_KEY } from "./ThemeToggle";
export type { ThemeToggleProps } from "./ThemeToggle";

export * as Icons from "./Icons";
