import { useSearchParams } from "react-router";

export default function useQueryParams() {

    const [searchParams, setSearchParams] = useSearchParams();

    // Convert params to plain object
    const params = Object.fromEntries(searchParams.entries());

    // Update one or multiple params
    const updateParams = (updates,options = {replace: true,preventScrollReset: true,} ) => {
        const newParams = new URLSearchParams(searchParams);

        Object.entries(updates).forEach(([key, value]) => {

            // Remove null/undefined/empty params
            if (
                value === null ||
                value === undefined ||
                value === ''
            ) {

                newParams.delete(key);

            } else {

                newParams.set(key, value);

            }

        });

        setSearchParams(newParams, options);

    };

    // Remove params
    const removeParams = (keys) => {

        const newParams = new URLSearchParams(searchParams);

        keys.forEach((key) => {
            newParams.delete(key);
        });

        setSearchParams(newParams, {
            replace: true,
            preventScrollReset: true,
        });

    };

    // Clear all params
    const clearParams = () => {

        setSearchParams({}, {
            replace: true,
            preventScrollReset: true,
        });

    };

    return {
        params,
        searchParams,
        updateParams,
        removeParams,
        clearParams,
    };
}