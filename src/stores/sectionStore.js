import { proxy } from "valtio";

export const sectionStore = proxy({
sections: [],
navbar: {},
footer:{},
fonts: {}
});

export const upsertSection = ({ sectionid, sectionData }) => {
  const index = sectionStore.sections.findIndex(
    (sec) => sec.id === sectionid
  );
  const result = sectionStore.sections[index] = sectionData;
  return result;
}; 