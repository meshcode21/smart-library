import { Spinner } from "@/components/ui/spinner"

export function LoadingPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 h-screen w-screen">
      <Spinner className="size-10 text-primary"/>
    </div>
  )
}
