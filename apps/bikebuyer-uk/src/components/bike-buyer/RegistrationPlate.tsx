import type {InputHTMLAttributes} from 'react';
/** Label is supplied by the owning form; decorative UK identifier is not a second label. */
export function RegistrationPlate(props:InputHTMLAttributes<HTMLInputElement>){return <div className="bbuk-plate"><span aria-hidden="true">UK</span><input {...props} placeholder="ENTER REG" autoCapitalize="characters" spellCheck={false} maxLength={12}/></div>;}
