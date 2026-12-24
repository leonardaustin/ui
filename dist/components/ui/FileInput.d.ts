import { type ChangeEvent } from "react";
import type { FileAttrs } from "./useNamedControl";
export interface FileInputProps extends FileAttrs {
    /** Text of the button-styled control. Defaults to `"Choose file"` (`"Choose files"` when `multiple`). */
    buttonLabel?: string;
    /** Shown beside the button while nothing is selected. Defaults to `"No file chosen"`. */
    emptyText?: string;
    /** Receives picker selections with the input change event. The caller owns upload and file validation. */
    onFilesChange?: (files: FileList, event: ChangeEvent<HTMLInputElement>) => void;
}
/** Compact native file picker for forms: a button-styled label plus the selected file names. */
export declare function FileInput({ buttonLabel, emptyText, multiple, disabled, onChange, onFilesChange, className, id, required, "aria-describedby": describedBy, "aria-invalid": ariaInvalid, ref, ...inputProps }: FileInputProps): import("react/jsx-runtime").JSX.Element;
