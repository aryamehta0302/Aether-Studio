import { LoadingState } from '@/shared/components/dashboard';

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6">
      <LoadingState />
    </div>
  );
}
