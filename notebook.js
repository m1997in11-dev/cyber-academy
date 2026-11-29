export function notebookEntries(units, notes={}, favorites=[], query='', mode='all') {
 const q=String(query).trim().toLowerCase();
 return units.map(unit=>({unit,note:typeof notes[unit.id]==='string'?notes[unit.id]:'',favorite:favorites.includes(unit.id)})).filter(x=>(mode==='notes'?!!x.note.trim():mode==='favorites'?x.favorite:!!x.note.trim()||x.favorite)&&`${x.unit.title} ${x.note} ${x.unit.id}`.toLowerCase().includes(q));
}
export function updateNote(notes,id,value){const next={...notes};if(value.trim())next[id]=value;else delete next[id];return next;}
export function toggleSaved(favorites,id){return favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];}
