import Skeleton from "@/shared/components/atoms/Skeleton";

interface ListRowSkeletonProps {
  rightSlot?: "badge-count-dots" | "timestamp";
}

export default function ListRowSkeleton({
  rightSlot = "timestamp",
}: ListRowSkeletonProps) {
  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3 flex-1">
        <Skeleton className="h-14 w-14 rounded-2xl shrink-0" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      {rightSlot === "badge-count-dots" ? (
        <>
          <Skeleton className="w-32 h-7 rounded-full" />
          <Skeleton className="w-28 h-8 mx-auto" />
          <Skeleton className="w-6 h-6 rounded-full ml-auto" />
        </>
      ) : (
        <Skeleton className="h-3 w-12" />
      )}
    </div>
  );
}
