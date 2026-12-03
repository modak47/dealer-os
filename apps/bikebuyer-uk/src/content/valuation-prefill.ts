import type {VehiclePrefill} from '../integrations/dealeros/vrm-core';
/** Apply only seller-confirmed basic details. Preserve all seller-entered mileage/contact/history/consent. */
export function applyVehiclePrefill(answers:Record<string,string|boolean>,vehicle:VehiclePrefill){
 const next:Record<string,string|boolean>={...answers,reg:vehicle.reg};
 for(const key of ['make','model','year','engine','colour'] as const)next[key]=vehicle[key]===undefined?'':String(vehicle[key]);
 return next;
}
