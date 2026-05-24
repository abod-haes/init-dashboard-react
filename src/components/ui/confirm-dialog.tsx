import { CheckCircle2, Info, LoaderCircle, Trash2, TriangleAlert } from "lucide-react"
import { useMemo, useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const CONFIRM_TYPE_STYLES = {
  destructive: {
    defaultConfirmVariant: "destructive" as const,
    accentBarClassName: "from-destructive/85 via-destructive/55 to-transparent",
    glowClassName: "from-destructive/18 via-destructive/8 to-transparent",
    iconWrapperClassName:
      "border-destructive/28 bg-destructive/10 text-destructive",
    iconCoreClassName: "bg-destructive/12",
    iconHaloClassName: "border-destructive/25",
    icon: <Trash2 />,
  },
  warning: {
    defaultConfirmVariant: "default" as const,
    accentBarClassName: "from-amber-500/80 via-amber-500/50 to-transparent",
    glowClassName: "from-amber-500/18 via-amber-500/8 to-transparent",
    iconWrapperClassName:
      "border-amber-500/30 bg-amber-500/10 text-amber-700",
    iconCoreClassName: "bg-amber-500/12",
    iconHaloClassName: "border-amber-500/25",
    icon: <TriangleAlert />,
  },
  success: {
    defaultConfirmVariant: "default" as const,
    accentBarClassName: "from-emerald-500/80 via-emerald-500/50 to-transparent",
    glowClassName: "from-emerald-500/18 via-emerald-500/8 to-transparent",
    iconWrapperClassName:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
    iconCoreClassName: "bg-emerald-500/12",
    iconHaloClassName: "border-emerald-500/25",
    icon: <CheckCircle2 />,
  },
  info: {
    defaultConfirmVariant: "default" as const,
    accentBarClassName: "from-primary/80 via-primary/50 to-transparent",
    glowClassName: "from-primary/18 via-primary/8 to-transparent",
    iconWrapperClassName:
      "border-primary/28 bg-primary/10 text-primary",
    iconCoreClassName: "bg-primary/12",
    iconHaloClassName: "border-primary/25",
    icon: <Info />,
  },
} as const

type ConfirmDialogProps = {
  type?: "destructive" | "warning" | "success" | "info"
  title: ReactNode
  description?: ReactNode
  trigger?: ReactNode
  icon?: ReactNode
  showTypeIcon?: boolean
  confirmLabel?: ReactNode
  confirmingLabel?: ReactNode
  cancelLabel?: ReactNode
  confirmVariant?: React.ComponentProps<typeof Button>["variant"]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onConfirm?: () => void | Promise<void>
  closeOnConfirm?: boolean
  contentClassName?: string
  cancelButtonClassName?: string
  confirmButtonClassName?: string
}

export function ConfirmDialog({
  type = "destructive",
  title,
  description,
  trigger,
  icon,
  showTypeIcon = true,
  confirmLabel = "Confirm",
  confirmingLabel = "Processing...",
  cancelLabel = "Cancel",
  confirmVariant,
  open,
  defaultOpen = false,
  onOpenChange,
  onConfirm,
  closeOnConfirm = true,
  contentClassName,
  cancelButtonClassName,
  confirmButtonClassName,
}: ConfirmDialogProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [isConfirming, setIsConfirming] = useState(false)
  const isControlled = open !== undefined
  const dialogOpen = isControlled ? open : internalOpen
  const resolvedTypeStyles = CONFIRM_TYPE_STYLES[type]

  const resolvedConfirmVariant = useMemo(() => {
    if (confirmVariant) {
      return confirmVariant
    }

    return resolvedTypeStyles.defaultConfirmVariant
  }, [confirmVariant, resolvedTypeStyles.defaultConfirmVariant])

  const iconNode = useMemo(() => {
    if (icon) {
      return icon
    }
    return resolvedTypeStyles.icon
  }, [icon, resolvedTypeStyles.icon])

  const handleOpenChange = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen)
    }

    if (!nextOpen) {
      setIsConfirming(false)
    }

    onOpenChange?.(nextOpen)
  }

  const handleConfirm = async () => {
    try {
      setIsConfirming(true)
      await onConfirm?.()

      if (closeOnConfirm) {
        handleOpenChange(false)
      }
    } finally {
      setIsConfirming(false)
    }
  }

  return (
    <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}

      <DialogContent
        showCloseButton={false}
        onEscapeKeyDown={(event) => {
          if (isConfirming) {
            event.preventDefault()
          }
        }}
        onPointerDownOutside={(event) => {
          if (isConfirming) {
            event.preventDefault()
          }
        }}
        className={cn(
          "overflow-hidden rounded-2xl border border-border/90 bg-card p-0 shadow-sm sm:max-w-md",
          contentClassName
        )}
      >
        

        <DialogHeader className="items-center gap-0 px-6 pb-0 pt-7 text-center">
          {showTypeIcon ? (
            <span
              className={cn(
                "relative mb-1 flex size-16 items-center justify-center rounded-full border [&_svg]:size-6",
                resolvedTypeStyles.iconWrapperClassName
              )}
              aria-hidden
            >
              <span className={cn("absolute -inset-1 rounded-full border", resolvedTypeStyles.iconHaloClassName)} />
              <span className={cn("absolute inset-1 rounded-full", resolvedTypeStyles.iconCoreClassName)} />
              <span className="relative z-10">{iconNode}</span>
            </span>
          ) : null}
          <DialogTitle className="text-lg font-semibold tracking-tight text-foreground">
            {title}
          </DialogTitle>
          {description ? (
            <DialogDescription className="max-w-[38ch] leading-6">
              {description}
            </DialogDescription>
          ) : null}
        </DialogHeader>

        <DialogFooter className="mx-0 mb-0 gap-2 border-border bg-muted/35 px-6 py-5 sm:justify-center sm:gap-2">
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isConfirming}
            className={cn("w-full sm:w-auto sm:min-w-28", cancelButtonClassName)}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            size="lg"
            variant={resolvedConfirmVariant}
            onClick={() => void handleConfirm()}
            disabled={isConfirming}
            className={cn("w-full sm:w-auto sm:min-w-36", confirmButtonClassName)}
          >
            {isConfirming ? (
              <span className="inline-flex items-center gap-1.5">
                <LoaderCircle className="size-4 animate-spin" />
                {confirmingLabel}
              </span>
            ) : (
              confirmLabel
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
