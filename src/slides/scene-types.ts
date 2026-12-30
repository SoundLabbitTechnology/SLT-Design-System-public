export type Box = { x:number; y:number; w:number; h:number };
export type Node = Box & { kind:'rect'|'text'|'image'; color?:string; fill?:string; border?:string; radius?:number; text?:string; font?:string; size?:number; bold?:boolean; align?:'left'|'right'|'center'; lineHeight?:number; src?:string };
