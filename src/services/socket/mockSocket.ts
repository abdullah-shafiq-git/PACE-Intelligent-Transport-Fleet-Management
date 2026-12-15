export class MockRealtime {connected=true;private listeners:Array<(p:any)=>void>=[];subscribe(fn:(p:any)=>void){this.listeners.push(fn);return()=>{this.listeners=this.listeners.filter(x=>x!==fn)}}emit(payload:any){this.listeners.forEach(fn=>fn(payload))}disconnect(){this.connected=false}reconnect(){this.connected=true}}
export const realtime=new MockRealtime();
