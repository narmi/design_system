import { useRef, useState } from "react";

export interface UseUploadOptions {
  /** Currently selected files. `Field.Upload` is controlled. */
  files: File[];
  /** Called with the next file list whenever files are added or removed. */
  onFilesChange: (files: File[]) => void;
  /**
   * When true, new selections append to `files` instead of replacing them.
   * When false, only the first file of a selection is kept and the rest are
   * discarded silently.
   */
  multiple?: boolean;
  /** When true, the drop zone is disabled and does not accept files. */
  isDisabled?: boolean;
  /**
   * The native input's `accept` list. Files that do not match it are left out
   * of `onFilesChange`, whether they were picked or dropped.
   */
  accept?: string;
}

/**
 * Whether `file` satisfies an `accept` list: a comma-separated mix of file
 * extensions (`.pdf`), MIME types (`application/pdf`) and wildcard MIME types
 * (`image/*`), compared case-insensitively. An empty list matches everything.
 */
export const matchesAccept = (file: File, accept = "") => {
  const tokens = accept
    .split(",")
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return tokens.some((token) => {
    if (token.startsWith(".")) return name.endsWith(token);
    if (token.endsWith("/*")) return type.startsWith(token.slice(0, -1));
    return type === token;
  });
};

/**
 * Manages file selection and drop zone interactions for `Field.Upload`:
 * add/remove, the native input's change event, and drag state.
 */
export const useUpload = ({
  files,
  onFilesChange,
  multiple = false,
  isDisabled = false,
  accept,
}: UseUploadOptions) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  // `dragenter`/`dragleave` fire for every descendant the pointer crosses, so a
  // plain boolean flickers as the cursor moves over children. Counting nested
  // enter/leave pairs keeps `isDragActive` stable for the whole drag.
  const dragDepth = useRef(0);

  const addFiles = (incoming: FileList | File[] | null) => {
    if (!incoming) return;
    // The browser applies `accept` to its picker only: a drop, or "All files"
    // in the picker, bypasses it. Filter here so both paths agree.
    const next = Array.from(incoming).filter((file) =>
      matchesAccept(file, accept),
    );
    if (next.length === 0) return;
    onFilesChange(multiple ? [...files, ...next] : [next[0]]);
  };

  const removeFile = (target: File) => {
    if (isDisabled) return;
    onFilesChange(files.filter((file) => file !== target));
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(event.target.files);
    // Reset after every file drop/selection.
    // Treat the same file as new every time so onFilesChange fires.
    event.target.value = "";
  };

  const resetDrag = () => {
    dragDepth.current = 0;
    setIsDragActive(false);
  };

  const dropZoneProps = {
    onDragEnter: (event: React.DragEvent) => {
      event.preventDefault();
      if (isDisabled) return;
      dragDepth.current += 1;
      setIsDragActive(true);
    },
    onDragOver: (event: React.DragEvent) => {
      event.preventDefault();
    },
    onDragLeave: (event: React.DragEvent) => {
      event.preventDefault();
      if (isDisabled) return;
      dragDepth.current -= 1;
      if (dragDepth.current <= 0) resetDrag();
    },
    onDrop: (event: React.DragEvent) => {
      event.preventDefault();
      if (isDisabled) return;
      resetDrag();
      addFiles(event.dataTransfer?.files ?? null);
    },
  };

  return {
    inputRef,
    isDragActive,
    dropZoneProps,
    removeFile,
    handleChange,
  };
};
