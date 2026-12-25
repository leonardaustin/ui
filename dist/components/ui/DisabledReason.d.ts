/**
 * Internal: says why its parent control is disabled. Render it inside the
 * control and point the control's `aria-describedby` at `id`. The tooltip has
 * no wrapper, so the control keeps its layout, and is portalled, so cards and
 * tables can't clip it.
 */
export declare function DisabledReason({ id, reason }: {
    id: string;
    reason: string;
}): import("react/jsx-runtime").JSX.Element;
