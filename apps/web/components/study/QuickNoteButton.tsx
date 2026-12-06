"use client";
/** Feature 2 on Home: start a quick note without a passage ("Ik zit in een preek" can be ticked in the form). */
import { PenLine } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import type { BookInfo } from "@/lib/notes/reference";
import { QuickNoteForm, type SermonOption } from "./QuickNoteForm";

type Props = {
  className?: string;
  books?: BookInfo[];
  translation?: string;
  /** the last sermon's details, for when "Ik zit in een preek" is ticked */
  lastSermon?: SermonOption["last"];
};

export function QuickNoteButton({ className = "button secondary", books, translation, lastSermon = null }: Props) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        <PenLine size={18} aria-hidden="true" />
        Snelle aantekening
      </button>
      <Sheet
        open={open}
        onClose={() => {
          setOpen(false);
          router.refresh(); // the new concept shows in the recent notes
        }}
        title="Snelle aantekening"
      >
        <QuickNoteForm passage={null} books={books} translation={translation} sermon={{ start: false, last: lastSermon }} onClose={() => setOpen(false)} />
      </Sheet>
    </>
  );
}
