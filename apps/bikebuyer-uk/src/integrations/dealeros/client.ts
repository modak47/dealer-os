import 'server-only';
import {dealerConfiguration as configuration,sendLead as transport} from './client-core';
import type {Lead} from './contract';
export {DeliveryError,retryDelay} from './client-core';
export const dealerConfiguration=()=>configuration(process.env);
export const sendLead=(payload:Lead,options:{dryRun?:boolean}={})=>transport(payload,{...options,environment:process.env});
