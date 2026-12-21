import { useQuery, useQueryClient } from "@tanstack/react-query"
import { Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow, } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import DeleteItems from "@/components/Form/DeleteItems"
import Addnew from "@/components/reusable/addnew"
import AddProductType from "./AddProductType"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios"
import { useDisclosure } from "@mantine/hooks"


export default function ProductTypesList(){
    const {params,updateParams, removeParams,} = useQueryParams();
    const queryClient = useQueryClient();
    const {data:types, isPending, isLoading, isError, error} = useQuery({
        queryKey:['PRODUCT_TYPES', {id:params?.siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/product/types/${params?.siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['PRODUCT_TYPES', {id:params?.siteid}]); },
    });
    const url = `/api/shop/delete/product-type`
    const [opened, handlers] = useDisclosure(false)

    return(
        <>

            <br />
            {types && (
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead><Checkbox  /></TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Edit</TableHead>
                            <TableHead>Delete</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {types.map((type, index)=> (
                            <TableRow
                                className="has-data-[state=checked]:bg-muted/50"
                                key={type.id}
                            >
                                <TableCell>
                                    <Checkbox id={`table-checkbox-${type.id}`} />
                                </TableCell>
                                <TableCell className="font-medium">
                                    <div className="flex flex-col md:flex-row md:items-center gap-2">
                                        <img src={type.picture} alt={type.name + 'Picture'}  width={150} height={150} className="w-14 h-14 rounded-full object-cover" />
                                        <p>{type.name}</p>
                                    </div>
                                </TableCell>
                                
                                <TableCell>
                                    <Addnew title="Add Property Type" text="Add Property Type">
                                        <AddProductType label="Property Type" />
                                    </Addnew>
                                </TableCell>
                                <TableCell>
                                    {<DeleteItems 
                                        btn={true} 
                                        title="Product Types" 
                                        text="Are you sure you want to delete this product type" 
                                        ids={[type.id]} 
                                        url={url} 
                                        query={['PRODUCT_TYPES,', {id:params?.siteid}]}
                                    />}
                                </TableCell>
                            </TableRow>  
                        ))}
                    </TableBody>
                </Table>
            )}
        </>
    )
}