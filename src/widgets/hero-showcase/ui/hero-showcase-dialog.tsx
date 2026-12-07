"use client";

import { IconCheck, IconRocket } from "@tabler/icons-react";
import { Button } from "@/registry/atoms/button/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/organisms/dialog/dialog";
import { DEFAULT_RELEASE_ID } from "../model/hero-showcase.data";

export interface HeroShowcaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  environmentLabel: string;
  releaseId: string;
  onConfirm: () => void;
  copy: {
    openDialogButton: string;
    dialogCloseLabel: string;
    dialogTitle: string;
    dialogDescription: string;
    dialogEnvironmentLabel: string;
    dialogReleaseLabel: string;
    dialogConfirmButton: string;
  };
}

export function HeroShowcaseDialog({
  open,
  onOpenChange,
  environmentLabel,
  releaseId,
  onConfirm,
  copy,
}: Readonly<HeroShowcaseDialogProps>) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" size="sm" className="w-full sm:w-auto">
          <IconRocket className="size-4 shrink-0" aria-hidden="true" />
          <span>{copy.openDialogButton}</span>
        </Button>
      </DialogTrigger>

      <DialogContent
        closeLabel={copy.dialogCloseLabel}
        className="w-[calc(100vw-2rem)] max-w-md sm:w-full"
      >
        <DialogHeader>
          <DialogTitle>{copy.dialogTitle}</DialogTitle>
          <DialogDescription>{copy.dialogDescription}</DialogDescription>
        </DialogHeader>

        <div className="space-y-2 rounded-control border border-border-default bg-surface p-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-ink-secondary">
              {copy.dialogEnvironmentLabel}:
            </span>
            <span className="font-mono font-medium text-ink-primary">
              {environmentLabel}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-ink-secondary">
              {copy.dialogReleaseLabel}:
            </span>
            <span className="break-all font-mono font-medium text-accent-brand">
              {releaseId || DEFAULT_RELEASE_ID}
            </span>
          </div>
        </div>

        <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <DialogClose asChild>
            <Button type="button" variant="outline" className="w-full sm:w-auto">
              {copy.dialogCloseLabel}
            </Button>
          </DialogClose>
          <Button
            type="button"
            onClick={onConfirm}
            className="w-full sm:w-auto"
          >
            <IconCheck className="size-4 shrink-0" aria-hidden="true" />
            <span>{copy.dialogConfirmButton}</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
