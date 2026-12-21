import DynamicTeams from "../Variants/Teams/Teamvariants";
import { queryParamsStore } from "@/stores/queryParamsStore";
import AddSubsection from "../../Editor/Components/AddSubsection";
import RearrangeSubsections from "../../Editor/Components/RearrangeSubsections";
import { useSnapshot } from "valtio";
import AddMember from "../Variants/Teams/AddTeamMember";

export default function People({section}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, editor} = params?.state
    const persons = section.section_subsections;
    const member = section.section_subsections[0];
    console.log(member);
    return(
        <>
            <div>
                {<div className="flex items-center justify-center py-4">
                    <AddMember member={member} />
                    {/*<AddSubsection template={persons[0]} id={section.id} title="Team Member" orderNumber={persons.length + 1} />*/}
                    <RearrangeSubsections cards={persons} title="Re-arrange Team Members" />
                </div>}
                <>
                    <DynamicTeams section={section}  />
                </> 
                {<div className="flex items-center justify-center py-4">
                    {<AddSubsection template={persons[0]} id={section.id} title="Team Member" orderNumber={persons.length + 1} />}
                </div> }
            </div>
        </>
    )
}

