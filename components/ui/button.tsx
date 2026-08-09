import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "app-btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "app-btn-primary border border-primary/30 bg-card text-primary shadow-sm transition-colors hover:border-primary/50 hover:bg-primary/10",
        gold: "app-btn-gold bg-gold-gradient border border-transparent text-[hsl(0_0%_7%)] shadow-sm transition-all hover:shadow-md hover:brightness-110",
        destructive:
          "app-btn-destructive bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "app-btn-outline border border-border bg-transparent text-foreground hover:border-primary/40 hover:text-primary",
        secondary:
          "app-btn-secondary bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "app-btn-ghost text-muted-foreground hover:bg-primary/10 hover:text-primary",
        link: "app-btn-link text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3",
        lg: "h-11 rounded-lg px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
