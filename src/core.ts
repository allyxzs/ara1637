// Core computations (zero dependencies, Node 22+ type stripping).
export interface Input { current_speed_ms:number; width_km:number; depth_m:number; temp_diff_c:number }
export interface Result { transport_sv:number; travel_1000km_days:number; heat_transport_proxy:number; deflection_index:number; tidal_range_proxy_m:number }
const r4=(x:number):number=>Math.round(x*10000)/10000;
export const DEMO_INPUT:Input={current_speed_ms:1.8,width_km:80,depth_m:400,temp_diff_c:6};
export function compute(v:Input):Result{
  const current_speed_ms=v.current_speed_ms;const width_km=v.width_km;const depth_m=v.depth_m;const temp_diff_c=v.temp_diff_c;
  if(!isFinite(current_speed_ms)||current_speed_ms<0.01||current_speed_ms>5||!isFinite(width_km)||width_km<1||width_km>2000||!isFinite(depth_m)||depth_m<1||depth_m>5000||!isFinite(temp_diff_c)||temp_diff_c<0||temp_diff_c>30) throw new Error("input out of range");
  const transport_sv=(current_speed_ms * width_km * depth_m / 1000.0);const travel_1000km_days=(1000.0 / (current_speed_ms * 86.4));const heat_transport_proxy=(current_speed_ms * width_km * depth_m * temp_diff_c / 100000.0);const deflection_index=(current_speed_ms * temp_diff_c * 2.0);const tidal_range_proxy_m=(depth_m / 200.0 + current_speed_ms);
  return {transport_sv:r4(transport_sv),travel_1000km_days:r4(travel_1000km_days),heat_transport_proxy:r4(heat_transport_proxy),deflection_index:r4(deflection_index),tidal_range_proxy_m:r4(tidal_range_proxy_m)};
}
export function demo():{input:Input;result:Result}{return {input:DEMO_INPUT,result:compute(DEMO_INPUT)}}
