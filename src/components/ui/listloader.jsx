import { Skeleton } from "./skeleton"

export default function Listloader(){
    return(
        <>
        <div className="grid grid-cols-1 gap-2">
          {Array(15)
          .fill(0)
          .map((_, index) => (
            <Skeleton key={index} className="h-4 w-62.5" />
          ))}
        </div>
        </>
    )
}