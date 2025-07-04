import { cn } from "@/lib/utils";

export function Card({ children, className }: any) {
  return <div className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)}>{children}</div>;
}

export function CardContent({ children, className }: any) {
  return <div className={cn("p-6 pt-0", className)}>{children}</div>;
}
