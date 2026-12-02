import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-green bg-green text-[#05130a] hover:bg-green-dim",
        outline: "border-border-bright bg-transparent text-foreground hover:border-green hover:text-green",
        accent: "border-amber bg-transparent text-amber hover:bg-amber/10",
        ghost: "border-transparent bg-transparent text-muted hover:text-green",
      },
      size: {
        default: "min-h-10",
        sm: "min-h-9 px-3 text-xs",
        lg: "min-h-12 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
