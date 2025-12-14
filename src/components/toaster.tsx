"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

export const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      toastOptions={{
        classNames: {
          icon: "hidden",
          toast:
            "toast font-medium bg-white-primary text-neutral-primary border-neutral-primary! text-base shadow-xl",
          description: "text-neutral-secondary font-normal text-sm",
          actionButton:
            "bg-white-primary! hover:bg-neutral! text-neutral-primary! rounded-full! text-sm! border! border-solid! border-neutral-primary! min-h-[36px]! min-w-[36px]! gap-2! px-3! py-[6px]! leading-normal! tracking-normal! transition-colors!",
          cancelButton:
            "bg-white-primary! hover:bg-neutral! text-neutral-primary! rounded-full! text-sm! border! border-solid! border-neutral-primary! min-h-[36px]! min-w-[36px]! gap-2! px-3! py-[6px]! leading-normal! tracking-normal! transition-colors!",
          error:
            "text-destructive-primary! border-destructive-primary! [&>div>div]:text-destructive-primary! [&>button]:text-destructive-primary! [&>button]:border-destructive-primary! [&>button:hover]:bg-destructive-soft-hover!",
        },
      }}
      {...props}
    />
  );
};
