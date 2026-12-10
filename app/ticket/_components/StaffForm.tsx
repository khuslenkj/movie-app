import { ChangeEventHandler, MouseEvent } from "react"

type Props = {
    checked: boolean
    handleValue: ChangeEventHandler<HTMLInputElement, HTMLInputElement>
    handleSubmit: (event: MouseEvent<HTMLButtonElement>) => void
    pin: boolean
    wrong: boolean
    value: string
}

export const StaffForm = ({checked, handleSubmit, handleValue, wrong, value}: Props) => {
  return (
    <form className='w-87.5 p-5 border border-black dark:border-white rounded-4xl'>
        <div className='flex justify-between mb-7.5'>
            <div className='font-semibold'>Staff admission</div>
            <div className='text-xs'>{checked ? 'Already checked in' : 'Awaiting check-in'}</div>
        </div>
        <div className="text-sm">Staff PIN</div>
        <div className={`flex gap-2 h-12 ${checked && 'hidden'}`}>
            <input onChange={handleValue} type="text" className="border rounded-2xl w-full pl-2" />
            <button disabled={!value} onClick={handleSubmit} className={`w-full rounded-2xl bg-black dark:bg-white ${value ? '' : 'opacity-50'} text-white dark:text-black text-sm font-semibold flex justify-center items-center`}>Check in ticket</button>
        </div>
        <div className={`text-red-600 text-sm ${!wrong ? 'hidden' : ''}`} >Staff pin is wrong</div>
        <div className="text-xs">{checked ? 'This ticket has already been used' : 'Cheking in admits everyone on this ticket'}</div>
    </form>
  )
}
