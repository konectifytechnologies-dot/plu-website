import { db } from "./db";

export async function addSections(sections){
    try{
        const sectionsToInsert = [];
        const elementsToInsert = [];

        const processSection = (section, section_id=null) => {
            const {section_elements = [], section_subsections=[], ...sectionData} = section;

            sectionsToInsert.push({
                ...sectionData,
                section_id: section_id // keep track of parent for subsections
            });

             section_elements.forEach((el) => {
                elementsToInsert.push({
                ...el,
                section_id: section.id // foreign key back to section
                });
            });

            section_subsections.forEach((sub) => processSection(sub, sub.section_id));

        }
        sections.forEach((sec) => processSection(sec));
        await db.transaction("rw", db.sections, db.elements, async () => {
            //await db.sections.clear();
            //await db.elements.clear();

            await db.sections.bulkPut(sectionsToInsert);
            await db.elements.bulkPut(elementsToInsert);
        });

        return { success: true, sections: sectionsToInsert, elements: elementsToInsert };
    }catch(error){
        return {error:error.message, code:3}
    }
} 

export async function updateBrandFont(shopId, fontFamily, isFor) {
    await db.transaction('rw', db.elements, async () => {

        await db.elements
            .where('shop_id')
            .equals(shopId)
            .modify(element => {

                const style = element.data?.style;

                const shouldUpdate =
                    isFor === 'headers'
                        ? element.type === 'text' && style !== 'p'
                        : element.type === 'button' ||
                          (element.type === 'text' && style === 'p');

                if (!shouldUpdate) return;

                element.styles = {
                    ...element.styles,
                    fontFamily,
                };
            });

    });
}

export async function insertNewSection(sectionId, newSection) {
  try {
    const sectionsToUpsert = [];
    const elementsToUpsert = [];

    const processSection = (section, parentSectionId = null) => {
      const {
        section_elements = [],
        section_subsections = [],
        ...sectionData
      } = section;

      sectionsToUpsert.push({
        ...sectionData,
        section_id: parentSectionId, // parent for subsections
      });

      section_elements.forEach((el) => {
        elementsToUpsert.push({
          ...el,
          section_id: section.id,
        });
      });

      section_subsections.forEach((sub) =>
        processSection(sub, section.id)
      );
    };

    processSection(newSection);

    await db.transaction("rw", db.sections, db.elements, async () => {
      /**
       * 1. Remove old elements belonging to this section tree
       */
      const sectionIdsToDelete = await db.sections
        .where("section_id")
        .equals(sectionId)
        .primaryKeys();

      sectionIdsToDelete.push(sectionId);

      await db.elements
        .where("section_id")
        .anyOf(sectionIdsToDelete)
        .delete();

      /**
       * 2. Remove old subsections + main section
       */
      await db.sections
        .where("id")
        .anyOf(sectionIdsToDelete)
        .delete();

      /**
       * 3. Insert updated section tree
       */
      await db.sections.bulkPut(sectionsToUpsert);
      await db.elements.bulkPut(elementsToUpsert);
    });

    return {
      success: true,
      section: newSection,
      sections: sectionsToUpsert,
      elements: elementsToUpsert,
    };
  } catch (error) {
    return { error: error.message, code: 3 };
  }
}


export async function insertSubsection(subsection){
    try{

        const elements = subsection.section_elements;
        const {section_elements, ...subData} = subsection;
        const data = await db.sections.add(subData)
        const add = await db.elements.bulkPut(elements);
        
        return {success:true, data}
    }catch(error){
        return {error:error.message, code:3}
    }
}

export async function addServiceSections(subsections, sectionid){
    try{
        const removed = await db.sections.where('section_id').equals(sectionid).delete();
        const elements = []
        const subs = subsections.map((subsection)=> {
            const {section_elements, ...subData} = subsection;
            section_elements.map((el)=> {
                elements.push(el)
            })
            return subData
        })
        const data = await db.sections.bulkPut(subs)
        const els = await db.elements.bulkPut(elements);

        return {success:true, data};

    }catch(error){
        return {error:error.message, code:3}
    }
}



export async function getElements({queryKey}){
    try{
        const [_key, {id}] = queryKey;
        const elements = await db.elements.where('section_id').equals(id).toArray();
        return elements;

    }catch(error){
        return {error:error.message, code:3}
    }
}

export async function hasSections(id){
    try{
        const sections = await db.sections.where("page_id").equals(id).toArray();
        const isEmpty = sections.length > 1;
        return isEmpty;

    }catch(error){
        return {error:error.message, code:3}
    }
}





export async function fetchSections({queryKey}){
    try{
        const [_key, {id, website}] = queryKey;
        const global = await db.sections
                    .where('shop_id')
                    .equals(website)
                    .filter(
                        section =>
                        (section.name === 'Navbar' || section.name === 'Footer') &&
                        section.is_display !== false
                    )
                    .toArray();
        global.sort((a, b) => (a.name === "Navbar" ? -1 : 1));

        const globalIds = global.map((s) => s.id);
        const globalSubsections = await db.sections.where('section_id').anyOf(globalIds).toArray()
        
        const pageSections = await db.sections.where("page_id").equals(id).toArray();
        pageSections.sort((a, b) => (a.order_number ?? 0) - (b.order_number ?? 0));
        const allSections = [...global, ...pageSections, ...globalSubsections];

        
 

        const sectionIds = allSections.map((s) => s.id);
        

        const allElements = await db.elements
        .where("section_id")
        .anyOf(sectionIds)
        .toArray();

        const elementsBySection = allElements.reduce((acc, el) => {
        acc[el.section_id] = acc[el.section_id] || [];
        acc[el.section_id].push(el);
        return acc;
      }, {});

      Object.keys(elementsBySection).forEach((section_id) => {
        elementsBySection[section_id].sort(
          (a, b) => (a.position ?? 0) - (b.position ?? 0)
        );
      });

      const buildTree = (section_id = null) =>
      allSections
        .filter((sec) => sec.section_id === section_id)
        .sort((a, b) => (a.order_number ?? 0) - (b.order_number ?? 0))
        .map((sec) => ({
          ...sec,
          section_elements: elementsBySection[sec.id] || [],
          section_subsections: buildTree(sec.id),
        }));

        const rootSections = [
      ...global,
      ...pageSections.filter((p) => !p.section_id), // only top-level page sections
    ];

    // build tree for only the main sections
    return rootSections.map((sec) => ({
      ...sec,
      section_elements: elementsBySection[sec.id] || [],
      section_subsections: buildTree(sec.id),
    }));
        
        return [...navbarFooter, ...pageTree];

    }catch(error){
        return {error:error.message, code:3} 
    }
}

export async function addElement(element){
    try{
        const newElement = {
            ...element,
            data:{...element.data},
            styles:{...element.styles},
            mobileStyles:{...element.mobileStyles},
        }

        const add = await db.elements.add(element);
        return {success:true, add}

    }catch(error){
        return {error:error.message, code:3}
    }
}


export async function insertSection(section){
    try{
        const subsections = section.section_subsections.map((sub)=> {
            return {
                ...sub,
                styles:{...sub.styles},
                mobileStyles: {...sub.mobileStyles},
                section_elements: sub.section_elements.map((el)=> {
                    return {
                        ...el,
                        data:{...el.data},
                        styles:{...el.styles},
                        mobileStyles:{...el.mobileStyles}
                    }
                })
            }
        });
        const uploadSection = {
            ...section,
            styles:{...section.styles},
            mobileStyles:{...section.mobileStyles},
            section_elements: section.section_elements.map((el)=> {
                    return {
                        ...el,
                        data:{...el.data},
                        styles:{...el.styles},
                        mobileStyles:{...el.mobileStyles}
                    }
            }),
            section_subsections: subsections
        }

        const allSections = [uploadSection]
        const data = await addSections(allSections)
        return {success:true, data}

    }catch(error){
        return {error:error.message, code:3}
    }
}

export async function updateElements(id, param, update){
    try{
        const element = await db.elements.get(id);
        if (!element) throw new Error("Element not found");

        const updates = {
            ...element[param],
            ...update
        }

       const add = await db.elements.update(id, {
            [param]:updates,
            is_dirty:true
        })
        return { success: true, add, element };
    }catch(error){ 
        return {error:error.message, code:3}
    }
}

export async function updateSection(id, param, newData) {
    try {


        const section = await db.sections.get(id);


        if (!section) {
            throw new Error("Section not found");
        }

        const updates = {
            ...(section[param] || {}),
            ...newData
        }; 

  

        const secUpdates = {
            [param]: updates,
            is_dirty:true
        };



        const result = await db.sections.update(id, secUpdates);



        const updatedSection = await db.sections.get(id);


        return {
            success: true,
            result,
            updatedSection,
            updates
        };

    } catch (error) {
        console.error(error);

        return {
            success: false,
            error: error.message
        };
    }
}

export async function updateElementData(id, updates) {
  try { 
    const updated = await db.elements.update(id, {
      ...updates,
      is_dirty: true, 
    });

    return updated > 0; // Dexie returns number of updated rows
  } catch (error) {
    console.error("Failed to update section:", error);
    throw error;
  }
}

export async function updateSectionData(sectionId, updates) {
  try {
    const updated = await db.sections.update(sectionId, {
      ...updates,
      is_dirty: true, 
    });

    return updated > 0; // Dexie returns number of updated rows
  } catch (error) {
    console.error("Failed to update section:", error);
    throw error;
  }
}

export async function bulkUpdateSubsections(sectionid, param, update){
    try{
        const subsections = await db.sections.where('section_id').equals(sectionid).toArray();
        const ids = subsections?.map(section => section.id) || [];
        if(ids.length >= 1){
            await db.transaction('rw', db.sections, async()=> {
                for (const id of ids){
                    const section = await db.sections.get(id);
                    if(!section) continue

                    const sub = {
                        ...section,
                        is_dirty:true,
                        [param]: {
                            ...section[param],
                            ...update
                        }
                    }

                    await db.sections.put(sub)
                }
            })
        }
    }catch(error){
        return {error:error.message, code:3}
    }
}

export async function rearangeSections(ids){
    try{
        await db.transaction('rw', db.sections, async()=> {
             for (const [index, id] of ids.entries()){
                const section = await db.sections.get(id);
                if(!section) continue

                const sec = {
                    ...section,
                    order_number: index + 1,
                    is_dirty:true
                }
                await db.sections.put(sec)

             }
        })


    }catch(error){
        return {error:error.message, code:3}
    }
}


export async function bulkUpdateElements(sectionid, textStyle=null, elementType, param, update){
    try{
        let data = null;
        const subsections = await db.sections.where('section_id').equals(sectionid).toArray();
        const subsectionIds = subsections.map(subsection => subsection.id);
        const elements = subsectionIds.length
        ? await db.elements
            .where('section_id')
            .anyOf(subsectionIds)
            .filter(element => {
                const matchesType = element.type === elementType;
                const matchesTextStyle = textStyle == null || element?.data?.style === textStyle;
                return matchesType && matchesTextStyle;
            })
            .toArray()
        : [];
        if(elements.length >= 1){
            await db.transaction('rw', db.elements, async()=> {
                for (const element of elements){
                    if(!element) {throw new Error("element not found")}
                    const newElement = {
                        ...element,
                        is_dirty:true,
                        [param]: {
                            ...element[param],
                            ...update
                        } 
                    }

                    data = await db.elements.put(newElement)
                }
            })
        }
        return {success:true, elements}

    }catch(error){
        return {error:error.message, code:3}
    }
}

export async function removeElement(id){
    try{
        const add = await db.deleted_elements.add({id});
        const deletion = await db.elements.delete(id);
        return {success:true, id}
    }catch(error){
        return {error:error.message, code:3}
    }
}


export async function removeSection(id){
    try{
        const add = await db.deleted_sections.add({id});
        const deletion = await db.sections.delete(id);
        return {success:true, id}
    }catch(error){
        return {error:error.message, code:3}
    }
}

export async function getDirtySectionsElements(id, website){
    try{
        const global = await db.sections
                    .where('shop_id')
                    .equals(website)
                    .filter(section => section.name === 'Navbar' || section.name === 'Footer')
                    .toArray();

        const globalIds = global.map((s) => s.id);
        const globalSubsections = await db.sections.where('section_id').anyOf(globalIds).toArray()

        const pageSections = await db.sections
            .where("page_id")
            .equals(id)
            .toArray();
        
        const allSections = global.concat(pageSections, globalSubsections);

        //allSections.sort((a, b) => (a.order_number ?? 0) - (b.order_number ?? 0));
        const deletedEls = await db.deleted_elements.toArray()
        const deletedSecs = await db.deleted_sections.toArray()
        const sections = allSections.filter((sec)=> sec.is_dirty === true);

        const sectionIds = allSections.map((s) => s.id);

        const elements =  await db.elements
            .where('section_id')
            .anyOf(sectionIds)
            .and(el => el.is_dirty === true )
            .toArray();
        
        return {allSections:sections, elements, deletedEls, deletedSecs}


    }catch(error){
        return {error:error.message, code:3}
    }
}

export async function clearDb(){
    try{
       const data = await Promise.all([
            db.sections.delete(),
            db.elements.delete(),
            db.deleted_elements.delete(),
            db.deleted_sections.delete(),
        ]);
        return {success:true, data}
    }catch(error){
        return {error:error.message, code:3}
    }
}



