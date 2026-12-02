import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-bright bg-bright text-background hover:border-amber hover:bg-amber",
        outline: "border-border-bright bg-transparent text-bright hover:border-bright hover:bg-bright hover:text-background",
        accent: "border-amber bg-amber text-background hover:bg-bright hover:text-background",
        ghost: "border-transparent bg-transparent text-muted hover:text-bright",
      },
      size: {
        default: "min-h-11",
        sm: "min-h-9 px-3 text-[10px]",
        lg: "min-h-14 px-7 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
