import Skeleton from "react-loading-skeleton";

function CardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <Skeleton height={200} />

      <Skeleton
        height={30}
        className="mt-3"
      />

      <Skeleton count={3} />
    </div>
  );
}

export default CardSkeleton;