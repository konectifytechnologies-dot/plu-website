import Dexie from 'dexie';

export const db = new Dexie('disqavDB');
db.version(1).stores({
  sections: '++id, name, page_id, section_id, shop_id, order_number, is_display',
  elements: '++id, shop_id, section_id, position, type',
  deleted_sections: '++id, id',
  deleted_elements: '++id, id',
});
