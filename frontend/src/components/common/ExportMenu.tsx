import { Download, FileSpreadsheet, FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

export function ExportMenu({ label = "Export" }: { label?: string }) {
  const notify = (fmt: string) =>
    toast.info(`${fmt} export is a UI placeholder`, {
      description: "Wire this up when the backend is connected.",
    });
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => notify("PDF")}>
          <FileText className="mr-2 h-4 w-4" /> Export PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => notify("Excel")}>
          <FileSpreadsheet className="mr-2 h-4 w-4" /> Export Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => notify("CSV")}>
          <FileText className="mr-2 h-4 w-4" /> Export CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => window.print()}>
          <Printer className="mr-2 h-4 w-4" /> Print
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ImportMenu() {
  const notify = (fmt: string) =>
    toast.info(`${fmt} import is a UI placeholder`, {
      description: "Wire this up when the backend is connected.",
    });
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Import
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => notify("Excel")}>
          <FileSpreadsheet className="mr-2 h-4 w-4" /> Import Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => notify("CSV")}>
          <FileText className="mr-2 h-4 w-4" /> Import CSV
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
