import {canonical,compute,validate,VERSION} from "./engine.js";
import type {Inputs,Result} from "./engine.js";
export type Payload={schema:"stemproof.receipt.v1",engine:string,experiment:string,inputs:Inputs,result:Result};
export type Receipt={payload:Payload,sha256:string};
export async function sha256(value:unknown):Promise<string>{const bytes=new TextEncoder().encode(canonical(value));return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");}
export async function issue(experiment:string,inputs:unknown):Promise<Receipt>{const valid=validate(experiment,inputs);const payload:Payload={schema:"stemproof.receipt.v1",engine:VERSION,experiment,inputs:valid,result:compute(experiment,valid)};return {payload,sha256:await sha256(payload)};}
export async function verify(value:unknown):Promise<{valid:boolean,integrity:boolean,replay:boolean,message:string}>{
 let integrity=false;
 try{
 if(typeof value!=="object"||value===null||Array.isArray(value))throw new Error("Receipt object required");
 const r=value as Receipt;
 if(Object.keys(r).length!==2||!r.payload||typeof r.sha256!=="string"||!/^([a-f0-9]{64})$/.test(r.sha256))throw new Error("Malformed receipt");
 if(Object.keys(r.payload).length!==5||r.payload.schema!=="stemproof.receipt.v1"||r.payload.engine!==VERSION)throw new Error("Unsupported schema or engine version");
 if(typeof r.payload.experiment!=="string")throw new Error("Invalid experiment");
 integrity=(await sha256(r.payload))===r.sha256;
 if(!integrity)return {valid:false,integrity:false,replay:false,message:"Digest mismatch: receipt contents changed."};
 const recomputed=compute(r.payload.experiment,r.payload.inputs);
 const replay=canonical(recomputed)===canonical(r.payload.result);
 return {valid:replay,integrity,replay,message:replay?"Digest matches and scientific output reproduced.":"Digest matches, but recomputed output differs."};
 }catch(e){return {valid:false,integrity,replay:false,message:e instanceof Error?e.message:"Invalid receipt"};}
}
