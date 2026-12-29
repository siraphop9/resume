"use client";
import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button onClick={() => window.print()} className="btn btn-main no-print">
      <Printer className="size-4" /> พิมพ์หรือบันทึก PDF
    </button>
  );
}
