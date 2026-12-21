import { Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
 } from "../ui/pagination"
 import useQueryParams from "@/hooks/useSearchParams";

export default function ListPagination({totalPages=10}){
    const {params, updateParams} = useQueryParams()
    const currentPage = parseInt(params?.count) || 1;
    const pages = []

    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    const handleNext = ()=> {
        const nextPage = currentPage + 1;
        updateParams({count:nextPage})
    } 

     
    return(
        <> 
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() =>
                    currentPage > 1 &&
                    updateParams({ count: currentPage - 1 })
                  }
                  className="cursor-pointer"
                />
              </PaginationItem>

              {pages.map((pg) => {
                const shouldShow =
                  pg === 1 ||
                  pg === totalPages ||
                  Math.abs(pg - currentPage) <= 1;

                if (!shouldShow) {
                  // render ellipsis only once per gap
                  if (
                    pg === currentPage - 2 ||
                    pg === currentPage + 2
                  ) {
                    return (
                      <PaginationItem key={`ellipsis-${pg}`}>
                        <PaginationEllipsis />
                      </PaginationItem>
                    );
                  }

                  return null;
                }

                return (
                  <PaginationItem key={pg}>
                    <PaginationLink
                      isActive={pg === currentPage}
                      onClick={() => updateParams({ count: pg })}
                      className="cursor-pointer"
                    >
                      {pg}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={handleNext}
                  className="cursor-pointer"
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </>
    )
}
