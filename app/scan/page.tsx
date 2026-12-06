import { Camera } from "@/components/Camera"
import { Metadata } from "next";

export const instant = false

const Scan = () => {
  return (
    <div className='w-full h-full flex flex-col items-center py-14 '>
        <div>CINEMA ENTRANCE</div>
        <div>Scan. Check. Enjoy.</div>
        <div>Scan a guest’s ticket to view their booking. Staff PIN is required to check in.</div>
        <Camera/>
    </div>
  )
}

export default Scan