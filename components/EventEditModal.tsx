// "use client";

// import { useState, useEffect } from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogFooter,
//   DialogClose,
// } from "./ui/dialog";
// import { Input } from "./ui/input";
// import { Button } from "./ui/button";
// import type { Event } from "@/types/event";

// interface EventEditModalProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   event?: Event | null;
//   onSave: (updated: Event) => Promise<void> | void;
// }

// export function EventEditModal({
//   open,
//   onOpenChange,
//   event,
//   onSave,
// }: EventEditModalProps) {
//   const [title, setTitle] = useState("");
//   const [startTime, setStartTime] = useState("");
//   const [endTime, setEndTime] = useState("");
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     setTitle(event?.title ?? "");
//     setStartTime(event?.startTime ?? "");
//     setEndTime(event?.endTime ?? "");
//     setError(null);
//   }, [event]);

//   if (!event) return null;

//   const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

//   const validate = () => {
//     if (!TIME_RE.test(startTime)) return "Invalid start time format (HH:MM)";
//     if (!TIME_RE.test(endTime)) return "Invalid end time format (HH:MM)";
//     const [sh, sm] = startTime.split(":").map(Number);
//     const [eh, em] = endTime.split(":").map(Number);
//     const startMin = sh * 60 + sm;
//     const endMin = eh * 60 + em;
//     if (endMin <= startMin) return "End time must be after start time";
//     return null;
//   };

//   const validationError = validate();

//   useEffect(() => {
//     // show validation errors live as user types
//     setError(validationError);
//   }, [validationError]);
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Edit Event</DialogTitle>
//           <DialogDescription>
//             Update the event title and save.
//           </DialogDescription>
//         </DialogHeader>

//         <div className="space-y-2 py-2">
//           <label className="text-sm font-medium">Title</label>
//           <Input value={title} onChange={(e) => setTitle(e.target.value)} />
//         </div>

//         <div className="grid grid-cols-2 gap-2 pt-2">
//           <div>
//             <label className="text-sm font-medium">Start time</label>
//             <Input
//               value={startTime}
//               onChange={(e) => setStartTime(e.target.value)}
//               placeholder="HH:MM"
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium">End time</label>
//             <Input
//               value={endTime}
//               onChange={(e) => setEndTime(e.target.value)}
//               placeholder="HH:MM"
//             />
//           </div>
//         </div>
//         {error && <div className="text-sm text-destructive mt-2">{error}</div>}

//         <DialogFooter>
//           <Button variant="outline" onClick={() => onOpenChange(false)}>
//             Cancel
//           </Button>
//           <Button
//             disabled={!!validate()}
//             onClick={async () => {
//               const validation = validate();
//               if (validation) {
//                 setError(validation);
//                 alert("Careful with the time inputs!");
//                 return;
//               }
//               await onSave({ ...event, title, startTime, endTime });
//               onOpenChange(false);
//             }}
//           >
//             Save
//           </Button>
//         </DialogFooter>
//         <DialogClose />
//       </DialogContent>
//     </Dialog>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import type { Event } from "@/types/event";

interface EventEditModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event?: Event | null;
  onSave: (updated: Event) => Promise<void> | void;
}

export function EventEditModal({
  open,
  onOpenChange,
  event,
  onSave,
}: EventEditModalProps) {
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (event) {
      setTitle(event.title);
      setStartTime(event.startTime);
      setEndTime(event.endTime);
    }
    setError(null); // Reset error when event changes
  }, [event]);

  const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

  const validate = () => {
    if (!TIME_RE.test(startTime)) return "Invalid start time format (HH:MM)";
    if (!TIME_RE.test(endTime)) return "Invalid end time format (HH:MM)";
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    const startMin = sh * 60 + sm;
    const endMin = eh * 60 + em;
    if (endMin <= startMin) return "End time must be after start time";
    return null;
  };

  const validationError = validate();

  // Update error whenever validation changes
  useEffect(() => {
    setError(validationError);
  }, [validationError]);

  if (!event) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Event</DialogTitle>
          <DialogDescription>
            Update the event title and save.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2">
          <label className="text-sm font-medium">Title</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <div>
            <label className="text-sm font-medium">Start time</label>
            <Input
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              placeholder="HH:MM"
            />
          </div>
          <div>
            <label className="text-sm font-medium">End time</label>
            <Input
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              placeholder="HH:MM"
            />
          </div>
        </div>
        {error && <div className="text-sm text-destructive mt-2">{error}</div>}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            disabled={!!validationError}
            onClick={async () => {
              const validation = validate();
              if (validation) {
                setError(validation);
                alert("Careful with the time inputs!");
                return;
              }
              if (event) {
                await onSave({ ...event, title, startTime, endTime });
                onOpenChange(false);
              }
            }}
          >
            Save
          </Button>
        </DialogFooter>
        <DialogClose />
      </DialogContent>
    </Dialog>
  );
}
