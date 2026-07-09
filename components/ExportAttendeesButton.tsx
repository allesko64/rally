"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExportAttendeesButtonProps {
  /** The event ID — passed through for future per-event filtering. */
  eventId: string;
}

/**
 * Client component that fetches `/api/export-attendees` and programmatically
 * triggers a CSV file download in the browser.
 *
 * Provides loading feedback while the request is in-flight and surfaces a
 * plain alert on failure so no additional toast dependency is required.
 */
export function ExportAttendeesButton({ eventId: _eventId }: ExportAttendeesButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleExport() {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = await fetch(`/api/export-attendees?eventId=${encodeURIComponent(_eventId)}`);

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      // Derive filename from Content-Disposition header, with a safe fallback.
      const disposition = response.headers.get("Content-Disposition") ?? "";
      const filenameMatch = disposition.match(/filename="([^"]+)"/);
      const filename = filenameMatch?.[1] ?? `attendees_export_${Date.now()}.csv`;

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      // Programmatically click a temporary anchor to trigger the download.
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("[ExportAttendeesButton] Export failed:", err);
      alert("Failed to export attendees. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      id="export-attendees-btn"
      type="button"
      onClick={handleExport}
      disabled={isLoading}
      aria-label="Export attendees as CSV"
      aria-busy={isLoading}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium",
        "border border-accent/30 bg-accent-muted text-accent",
        "transition-all duration-200",
        "hover:bg-accent/20 hover:border-accent/50",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
        "disabled:opacity-50 disabled:cursor-not-allowed"
      )}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4" aria-hidden="true" />
      )}
      {isLoading ? "Exporting…" : "Export to CSV"}
    </button>
  );
}
