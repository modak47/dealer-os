// Never log database error messages, URLs, queries, parameters or nested errors.
// Only these fixed labels may leave the server's connection boundary.
const codes=new Set(['ENETUNREACH','EHOSTUNREACH','ENOTFOUND','EAI_AGAIN','ECONNREFUSED','ECONNRESET','ETIMEDOUT','CERT_HAS_EXPIRED','DEPTH_ZERO_SELF_SIGNED_CERT','SELF_SIGNED_CERT_IN_CHAIN','UNABLE_TO_VERIFY_LEAF_SIGNATURE','UNABLE_TO_GET_ISSUER_CERT_LOCALLY','ERR_TLS_CERT_ALTNAME_INVALID','28P01','28000','42501','53300','57P03','3D000','42P01']);
export function leadStoreDiagnostic(error:unknown){
 if(!error||typeof error!=='object')return 'unclassified';
 const code='code' in error?error.code:undefined;
 return typeof code==='string'&&codes.has(code)?code:'unclassified';
}
