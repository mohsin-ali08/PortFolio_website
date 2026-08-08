"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DeleteDialog } from "@/components/admin/delete-dialog";
import { deleteProject } from "@/lib/actions/projects";
import { deleteAchievement } from "@/lib/actions/achievements";
import { deleteCertification } from "@/lib/actions/certifications";

type DeleteKind = "project" | "achievement" | "certification";

const deleteFns = {
  project: deleteProject,
  achievement: deleteAchievement,
  certification: deleteCertification,
};

interface AdminRowActionsProps {
  editHref: string;
  itemName: string;
  deleteKind: DeleteKind;
  id: string;
}

export function AdminRowActions({
  editHref,
  itemName,
  deleteKind,
  id,
}: AdminRowActionsProps) {
  const onDelete = () => deleteFns[deleteKind](id);

  return (
    <div className="flex items-center justify-end gap-1">
      <Button asChild variant="ghost" size="icon">
        <Link href={editHref}>
          <Pencil className="size-4" />
          <span className="sr-only">Edit {itemName}</span>
        </Link>
      </Button>
      <DeleteDialog itemName={itemName} onDelete={onDelete} />
    </div>
  );
}
