/** pg URL TLS options override its explicit ssl object. Remove them only AFTER the caller validates its target/CA policy. */
export function withoutUrlTlsOverrides(input:URL){const url=new URL(input.href);for(const key of ['ssl','sslmode','sslcert','sslkey','sslrootcert','uselibpqcompat'])url.searchParams.delete(key);return url.href;}
