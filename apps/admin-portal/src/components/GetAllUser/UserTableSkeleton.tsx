import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";
import type { UserTableSkeletonProps } from "@/types/types";

export function UserTableSkeleton({ rows = 5 }: UserTableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }, (_, index) => (
        <TableRow
          key={`user-skeleton-${index}`}
          className="border-b border-slate-100"
        >
          <TableCell className="px-4 py-3">
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 shrink-0 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          </TableCell>
          <TableCell className="px-4 py-3">
            <Skeleton className="h-5 w-20 rounded-md" />
          </TableCell>
          <TableCell className="px-4 py-3">
            <div className="flex items-center gap-2">
              <Skeleton className="size-3.5 shrink-0 rounded-sm" />
              <Skeleton className="h-4 w-36" />
            </div>
          </TableCell>
          <TableCell className="px-4 py-3">
            <div className="flex items-center gap-2">
              <Skeleton className="size-3.5 shrink-0 rounded-sm" />
              <Skeleton className="h-4 w-24" />
            </div>
          </TableCell>
          <TableCell className="px-4 py-3">
            <Skeleton className="h-6 w-20 rounded-full" />
          </TableCell>
          <TableCell className="px-4 py-3">
            <Skeleton className="h-6 w-24 rounded-md" />
          </TableCell>
          <TableCell className="px-4 py-3 text-center">
            <div className="flex justify-center">
              <Skeleton className="size-8 rounded-lg" />
            </div>
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}
