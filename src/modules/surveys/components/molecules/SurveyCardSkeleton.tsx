import Skeleton from "@/shared/components/atoms/Skeleton";

export default function SurveyCardSkeleton() {
  return (
    <div className="flex flex-col ds-bg rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
      <Skeleton className="w-full h-40 rounded-none" />
      <div className="flex flex-col gap-3 px-4 pt-3 pb-4">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <div className="grid grid-cols-2 gap-1 mt-1">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-28" />
        </div>
      </div>
      <div className="flex gap-2 px-4 pb-4 pt-2 border-t border-gray-100 dark:border-gray-800">
        <Skeleton className="h-8 flex-1 rounded-lg" />
        <Skeleton className="h-8 flex-1 rounded-lg" />
        <Skeleton className="h-8 flex-1 rounded-lg" />
      </div>
    </div>
  );
}
