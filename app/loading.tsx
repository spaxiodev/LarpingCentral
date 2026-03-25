import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Container className="pt-10 md:pt-14">
      <div className="grid gap-6">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-6 w-[min(560px,90%)]" />
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          <Skeleton className="h-[320px] rounded-[26px]" />
          <Skeleton className="h-[480px] rounded-[26px]" />
          <Skeleton className="h-[360px] rounded-[26px]" />
        </div>
      </div>
    </Container>
  );
}

