export type Inputs = Record<string, number>;
export type Point = {x:number,y:number};
export type Result = {metrics: Record<string,number>, points: Point[], xLabel:string,yLabel:string};
export type Field = {key:string,label:string,unit:string,min:number,max:number,step:number,initial:number};
export type Model = {name:string,category:string,description:string,equation:string,fields:Field[],metrics:Record<string,string>};
const f=(key:string,label:string,unit:string,min:number,max:number,step:number,initial:number):Field=>({key,label,unit,min,max,step,initial});
export const VERSION="1.0.0";
export const models:Record<string,Model>={
 projectile:{name:"Projectile motion",category:"Physics",description:"Explore ideal ballistic motion under constant gravity, without air resistance.",equation:"x = v cos(θ)t · y = v sin(θ)t − ½gt²",fields:[f("speed","Launch speed","m/s",1,100,1,30),f("angle","Launch angle","°",1,89,1,45),f("gravity","Gravity","m/s²",1,25,.01,9.81)],metrics:{range:"Range (m)",height:"Peak height (m)",duration:"Flight time (s)"}},
 pendulum:{name:"Simple pendulum",category:"Physics",description:"Numerically integrate a frictionless pendulum using fourth-order Runge–Kutta and measure energy drift.",equation:"θ″ = −(g/L) sin(θ)",fields:[f("length","Pendulum length","m",.2,10,.1,1),f("angle","Initial angle","°",1,80,1,30),f("gravity","Gravity","m/s²",1,25,.01,9.81),f("duration","Duration","s",1,30,1,10)],metrics:{period:"Small-angle period (s)",energy:"Initial energy / mass (J/kg)",drift:"Max relative energy drift (%)"}},
 solar:{name:"Solar energy",category:"Sustainability",description:"Estimate daily and annual solar output from a simplified daylight irradiance model, not a site forecast.",equation:"P(t) = A η I₀ sin(πt/D) × PR",fields:[f("area","Panel area","m²",1,100,.5,20),f("efficiency","Panel efficiency","%",5,35,1,20),f("irradiance","Peak irradiance","W/m²",100,1200,10,1000),f("daylight","Daylight duration","h",1,24,.5,12),f("performance","Performance ratio","%",50,100,1,80)],metrics:{peak:"Peak output (kW)",daily:"Daily energy (kWh)",annual:"Annual energy (kWh)"}},
 integration:{name:"Numerical integration",category:"Mathematics",description:"Approximate the area under exp(−x²) with composite Simpson’s rule. Compare against a refined numerical estimate.",equation:"∫ exp(−x²) dx ≈ h/3 [f₀ + 4f₁ + 2f₂ + … + fₙ]",fields:[f("upper","Upper bound","",.1,5,.1,2),f("pairs","Simpson interval pairs","",1,100,1,10)],metrics:{estimate:"Integral estimate",reference:"Refined estimate",error:"Absolute difference"}}
};
const round=(n:number):number=>{if(!Number.isFinite(n))throw new Error("Non-finite result");return Number(n.toFixed(8));};
export function canonical(value:unknown):string{
 if(value===null||typeof value==="string"||typeof value==="boolean")return JSON.stringify(value);
 if(typeof value==="number"&&Number.isFinite(value))return JSON.stringify(value);
 if(Array.isArray(value))return "["+value.map(canonical).join(",")+"]";
 if(typeof value==="object"&&value!==null)return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+canonical((value as Record<string,unknown>)[k])).join(",")+"}";
 throw new Error("Unsupported receipt value");
}
export function defaults(id:string):Inputs {return Object.fromEntries(model(id).fields.map(v=>[v.key,v.initial]));}
function model(id:string):Model {if(!Object.hasOwn(models,id))throw new Error("Unknown experiment");return models[id];}
export function validate(id:string,input:unknown):Inputs{
 const fields=model(id).fields;
 if(typeof input!=="object"||input===null||Array.isArray(input))throw new Error("Input object required");
 const i=input as Inputs;
 if(Object.keys(i).length!==fields.length)throw new Error("Unexpected input fields");
 for(const f of fields){const n=i[f.key];if(!Object.hasOwn(i,f.key)||typeof n!=="number"||!Number.isFinite(n)||n<f.min||n>f.max||((f.key==="pairs")&&!Number.isInteger(n)))throw new Error("Invalid "+f.label);}
 return Object.fromEntries(fields.map(f=>[f.key,i[f.key]]));
}
function simpson(b:number,n:number):number{const h=b/n;let sum=1+Math.exp(-b*b);for(let j=1;j<n;j++){const x=j*h;sum+=(j%2?4:2)*Math.exp(-x*x);}return h*sum/3;}
export function compute(id:string,input:unknown):Result{
 const i=validate(id,input);let metrics:Record<string,number>;let points:Point[]=[];let xLabel:string;let yLabel:string;
 if(id==="projectile"){
 const a=i.angle*Math.PI/180,vx=i.speed*Math.cos(a),vy=i.speed*Math.sin(a),t=2*vy/i.gravity;
 metrics={range:vx*t,height:vy*vy/(2*i.gravity),duration:t};
 for(let j=0;j<=100;j++){const s=t*j/100;points.push({x:vx*s,y:Math.max(0,vy*s-i.gravity*s*s/2)});}
 xLabel="Distance (m)";yLabel="Height (m)";
 }else if(id==="pendulum"){
 let theta=i.angle*Math.PI/180,w=0;const n=Math.ceil(i.duration/.002),h=i.duration/n,a=(x:number)=>-i.gravity/i.length*Math.sin(x),e=(x:number,v:number)=>.5*i.length*i.length*v*v+i.gravity*i.length*(1-Math.cos(x));const e0=e(theta,w);let drift=0;
 points.push({x:0,y:i.angle});
 for(let j=1;j<=n;j++){const k1=w,l1=a(theta),k2=w+h*l1/2,l2=a(theta+h*k1/2),k3=w+h*l2/2,l3=a(theta+h*k2/2),k4=w+h*l3,l4=a(theta+h*k3);theta+=h*(k1+2*k2+2*k3+k4)/6;w+=h*(l1+2*l2+2*l3+l4)/6;drift=Math.max(drift,Math.abs(e(theta,w)-e0)/e0);if(j%Math.ceil(n/200)===0||j===n)points.push({x:j*h,y:theta*180/Math.PI});}
 metrics={period:2*Math.PI*Math.sqrt(i.length/i.gravity),energy:e0,drift:100*drift};xLabel="Time (s)";yLabel="Angle (°)";
 }else if(id==="solar"){
 const peak=i.area*i.efficiency/100*i.irradiance*i.performance/100/1000,daily=2*peak*i.daylight/Math.PI;
 metrics={peak,daily,annual:365*daily};
 for(let j=0;j<=100;j++)points.push({x:i.daylight*j/100,y:peak*Math.sin(Math.PI*j/100)});
 xLabel="Hours after sunrise";yLabel="Power (kW)";
 }else{
 const estimate=simpson(i.upper,2*i.pairs),reference=simpson(i.upper,10000);metrics={estimate,reference,error:Math.abs(estimate-reference)};
 for(let j=0;j<=100;j++){const x=i.upper*j/100;points.push({x,y:Math.exp(-x*x)});}
 xLabel="x";yLabel="exp(−x²)";
 }
 return {metrics:Object.fromEntries(Object.entries(metrics).map(([k,v])=>[k,round(v)])),points:points.map(p=>({x:round(p.x),y:round(p.y)})),xLabel,yLabel};
}
