import { useQueryState, parseAsString } from "nuqs";

export function usePeriodQuery(){
    const [period, setPeriod] = useQueryState('period', parseAsString.withDefault('7d'))

    return {period, setPeriod}
}