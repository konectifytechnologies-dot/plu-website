import { Table,TableBody,TableCell,TableFooter,TableHead,TableHeader,TableRow} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import ResourceAction from "./ResourceAction";

export default function ResourceList({resources}){
    const items = resources.data;
    return(
        <>
            <div>
                <Table>
                    <TableHeader>
                    <TableRow className="hover:bg-transparent">
                        <TableHead>
                            <Checkbox  />
                        </TableHead>
                        <TableHead>title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Created Date</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {items.map((item) => ( 
                        <TableRow
                            key={item.id}
                            className="has-data-[state=checked]:bg-muted/50"
                        >
                        <TableCell>
                            <Checkbox id={`table-checkbox-${item.id}`} />
                        </TableCell>
                        <TableCell className="font-medium">{item.title}</TableCell>
                        <TableCell>{item.resource_category}</TableCell>
                        <TableCell>{item.created_at}</TableCell>
                        <TableCell className="text-right"><ResourceAction item={item} /></TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </div>
        </>
    )
}