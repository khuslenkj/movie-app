import { Armchair } from "lucide-react"
export const NotAvailable = () => {
  return (
    <div className='w-221 shrink min-w-175 h-fit border border-neutral-200 dark:border-border rounded-2xl flex flex-col justify-center items-center space-y-1'>
        <div className="mt-20"><Armchair size={20}/></div>
        <div className="text-base font-semibold">First, choose your showtime</div>
        <div className="text-xs font-normal mb-20">Then make yourself comfortable</div>
    </div>
  )
}
