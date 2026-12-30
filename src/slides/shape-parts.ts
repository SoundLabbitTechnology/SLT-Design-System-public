export type ShapePart={x:number;y:number;w:number;h:number;ellipse?:boolean};
/** Native rounded boxes have a fixed source radius, independent of box aspect ratio. */
export function roundedParts(box:{x:number;y:number;w:number;h:number;radius?:number}):ShapePart[]{
 const {x,y,w,h}=box;if(w<=0||h<=0)throw new Error('図形の幅と高さは正数です');
 const r=Math.min(box.radius??0,w/2,h/2);if(!r)return [{x,y,w,h}];
 if(w===h && r===w/2)return [{x,y,w,h,ellipse:true}];
 const parts:ShapePart[]=[];
 if(w>2*r)parts.push({x:x+r,y,w:w-2*r,h});
 if(h>2*r)parts.push({x,y:y+r,w,h:h-2*r});
 for(const [cx,cy]of [[x,y],[x+w-2*r,y],[x,y+h-2*r],[x+w-2*r,y+h-2*r]])if(!parts.some(p=>p.ellipse&&p.x===cx&&p.y===cy))parts.push({x:cx,y:cy,w:2*r,h:2*r,ellipse:true});
 return parts;
}
