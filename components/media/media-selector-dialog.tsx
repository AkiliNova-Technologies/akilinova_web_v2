"use client";

import { useMemo, useState } from "react";
import { CheckIcon, ImageIcon, SearchIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

type MediaAsset = {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  size: number;
  folder?: string | null;
};

interface MediaSelectorDialogProps {
  assets: MediaAsset[];
  value?: string | null;
  triggerLabel?: string;
  trigger?: React.ReactNode;
  onSelect: (asset: MediaAsset) => void;
}

export function MediaSelectorDialog({
  assets,
  value,
  triggerLabel = "Select Media",
  trigger,
  onSelect,
}: MediaSelectorDialogProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const imageAssets = useMemo(() => {
    return assets
      .filter((asset) => asset.mimeType.startsWith("image/"))
      .filter((asset) => {
        const query = search.toLowerCase();

        return (
          asset.name.toLowerCase().includes(query) ||
          asset.folder?.toLowerCase().includes(query)
        );
      });
  }, [assets, search]);

  const selectedAsset = assets.find((asset) => asset.url === value);

  const handleSelect = (asset: MediaAsset) => {
    onSelect(asset);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button type="button" variant="outline">
            <ImageIcon className="size-4" />
            {selectedAsset ? "Change Media" : triggerLabel}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-5xl rounded-2xl">
        <DialogHeader>
          <DialogTitle>Select media asset</DialogTitle>
        </DialogHeader>

        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search media..."
            className="pl-9"
          />
        </div>

        <ScrollArea className="h-[520px] pr-3">
          {imageAssets.length === 0 ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed text-center">
              <ImageIcon className="mb-3 size-8 text-muted-foreground" />
              <p className="text-sm font-medium">No image assets found</p>
              <p className="text-xs text-muted-foreground">
                Upload images in the Media Library first.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {imageAssets.map((asset) => {
                const selected = value === asset.url || value === asset.id;

                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => handleSelect(asset)}
                    className={cn(
                      "group relative w-32 h-32 overflow-hidden rounded-2xl border bg-muted text-left transition",
                      selected
                        ? "border-primary ring-1 ring-primary/30"
                        : "border-border hover:border-primary/50",
                    )}
                  >
                    <div className="relative w-32 h-32">
                      <img
                        src={asset.url}
                        alt={asset.name}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/40" />

                      {selected && (
                        <div className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <CheckIcon className="size-4" />
                        </div>
                      )}

                      <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-white">
                        <p className="truncate text-xs font-medium">
                          {asset.name}
                        </p>

                        <div className="mt-1 flex items-center justify-between gap-2">
                          <Badge
                            variant="secondary"
                            className="h-5 text-[10px]"
                          >
                            {asset.folder || "general"}
                          </Badge>

                          <span className="text-[10px] text-white/70">
                            {asset.mimeType.split("/")[1]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
