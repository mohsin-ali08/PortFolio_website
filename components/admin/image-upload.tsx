"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const BUCKET = "portfolio-images";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB.");
      return;
    }

    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() ?? "png";
      const path = `uploads/${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        toast.error(uploadError.message);
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from(BUCKET).getPublicUrl(path);

      onChange(publicUrl);
      toast.success("Image uploaded successfully");
    } catch {
      toast.error("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "relative flex h-32 w-48 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed bg-muted/40",
            !value && "border-muted-foreground/40"
          )}
        >
          {value ? (
            <>
              <Image
                src={value}
                alt="Project preview"
                fill
                sizes="(max-width: 768px) 100vw, 192px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute right-1.5 top-1.5 rounded-full bg-background/80 p-1 text-foreground transition-colors hover:bg-background"
                aria-label="Remove image"
              >
                <X className="size-4" />
              </button>
            </>
          ) : (
            <span className="text-xs text-muted-foreground">No image</span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Uploading…
              </>
            ) : (
              <>
                <UploadCloud className="size-4" />
                Upload image
              </>
            )}
          </Button>
          <p className="max-w-[12rem] break-words text-xs text-muted-foreground">
            PNG, JPG, or WebP. Max 5MB. Stored in the{" "}
            <code className="rounded bg-muted px-1">portfolio-images</code>{" "}
            bucket.
          </p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}
