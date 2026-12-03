export const BIKE_BUYER_MODULE_FIELDS: Record<string, readonly string[]> = {
  'bb-article':['heading','intro','blocks','sourceUrl','sourceHash','reviewFlags','image','corrections'],
  'bb-hero':['heading','body','proposition','imageId','alt','reassurances'],
  'bb-reviews':['heading','body','rating','sourceUrl','items','reviewCount','asOf'],
  'bb-process':['heading','items'],
  'bb-purchases':['heading','body','recordIds','pageId','linkLabel','purchaseLinkLabel','ctaHeading','ctaBody','ctaLinkLabel','manufacturerLinkLabel','locationLinkLabel'],
  'bb-manufacturers':['heading','body','items','moreLinks'],
  'bb-practical':['heading','body','items','documentHeading','documentPageId','documentLinkLabel'],
  'bb-team':['heading','body','imageId','alt','pageId','linkLabel','contactPageId','contactLinkLabel'],
  'bb-areas':['heading','body','items','pageId','linkLabel','featuredTitle','featuredPageId','featuredLinkLabel'],
  'bb-guides':['heading','body','items','pageId','linkLabel'],
  'bb-cta':['heading','body'],
};

export const SUPPORTED_PREVIEW_MODULES = ["hero", "body", "steps", "faq", "links", ...Object.keys(BIKE_BUYER_MODULE_FIELDS)] as const;

export type PreviewModule = { id: string; type: string; visible: boolean; fields: Record<string, unknown> };
export type PreviewSnapshot = {
  title: string; h1: string; path: string; type: string;sourceArchive?:boolean;
  seo?: { description?: string; index?: boolean }; modules: PreviewModule[];
  generatorQuality?: { blockers?: string[] }; media?: unknown[];
};

export function previewModuleIssues(modules: PreviewModule[]) {
  return modules.flatMap((module) => {
    if (!SUPPORTED_PREVIEW_MODULES.includes(module.type as typeof SUPPORTED_PREVIEW_MODULES[number]))
      return [`Module “${module.id}” uses unsupported type “${module.type}”. Edit or remove it before review.`];
    if(module.type === "links" && !Array.isArray(module.fields.items)) return [`Links module “${module.id}” has no structured relationships.`];
    if (module.type === "faq" && !Array.isArray(module.fields.items))
      return [`FAQ module “${module.id}” has no structured question and answer items.`];
    if (module.type === "steps" && !Array.isArray(module.fields.items) && !Array.isArray(module.fields.steps))
      return [`Steps module “${module.id}” has no structured step items.`];
    if(module.type==='bb-reviews'){
      const rating=module.fields.rating,count=module.fields.reviewCount,items=module.fields.items;
      if(rating!==undefined&&(!['string','number'].includes(typeof rating)||String(rating).trim()===''||!Number.isFinite(Number(rating))||Number(rating)<0||Number(rating)>5))return [`Reviews “${module.id}” need a valid whole-profile rating from 0 to 5.`];
      if(count!==undefined&&(!Number.isSafeInteger(count)||Number(count)<0||Array.isArray(items)&&Number(count)<items.length))return [`Reviews “${module.id}” need a whole-profile count at least as large as the selected reviews.`];
    }
    if(module.type==='bb-article'){
      const blocks=module.fields.blocks;
      if(!Array.isArray(blocks)||blocks.some(b=>!b||typeof b!=='object'||!['p','li','h2','h3','h4'].includes(b.tag)||typeof b.text!=='string'||!Array.isArray(b.links)||b.links.some((l:unknown)=>!l||typeof l!=='object'||typeof (l as {href?:unknown}).href!=='string'||typeof (l as {text?:unknown}).text!=='string')))return [`Article “${module.id}” needs structured source blocks.`];
      const corrections=module.fields.corrections;
      if(corrections!==undefined&&(!Array.isArray(corrections)||corrections.length>50||corrections.some(c=>!c||typeof c.original!=='string'||typeof c.replacement!=='string'||typeof c.reason!=='string'||c.original.length>10000||c.replacement.length>10000||(c.replacementLinks!==undefined&&(!Array.isArray(c.replacementLinks)||c.replacementLinks.some((l:unknown)=>!l||typeof l!=='object'||typeof (l as {href?:unknown}).href!=='string'||typeof (l as {text?:unknown}).text!=='string')))||!blocks.some(b=>b.text===c.original))))return [`Article “${module.id}” needs source-matched editorial corrections.`];
      const image=module.fields.image as Record<string,unknown>|undefined;
      if(image&&(typeof image.src!=='string'||!/^\/bike-buyer\/[a-zA-Z0-9/_.-]+$/.test(image.src)||image.src.includes('..')||typeof image.alt!=='string'||!image.alt.trim()||['title','caption'].some(k=>image[k]!==undefined&&(typeof image[k]!=='string'||String(image[k]).length>2000))||typeof image.width!=='number'||typeof image.height!=='number'||!Number.isSafeInteger(image.width)||!Number.isSafeInteger(image.height)||image.width<=0||image.height<=0||image.width>10000||image.height>10000))return [`Article “${module.id}” needs an approved local image with dimensions and alt text.`];
    }
    const supportedFields: Record<string, Set<string>> = {
      hero: new Set(["heading", "title", "body", "copy", "intro"]),
      body: new Set(["heading", "body", "copy"]),
      steps: new Set(["heading", "items", "steps"]),
      links: new Set(["heading","body","items"]),
      faq: new Set(["heading", "body", "items", "pageId", "linkLabel"]),
      ...Object.fromEntries(Object.entries(BIKE_BUYER_MODULE_FIELDS).map(([type,fields])=>[type,new Set(fields)])),
    };
    const unknown = Object.keys(module.fields).filter((key) => !supportedFields[module.type]?.has(key));
    return unknown.length ? [`Module “${module.id}” contains fields this preview cannot render: ${unknown.join(", ")}. Review them in the editor.`] : [];
  });
}

export function parsePreviewSnapshot(value: string): PreviewSnapshot {
  const parsed = JSON.parse(value) as Partial<PreviewSnapshot>;
  if (!parsed || typeof parsed !== "object" || typeof parsed.title !== "string" || typeof parsed.h1 !== "string" || typeof parsed.path !== "string" || !Array.isArray(parsed.modules))
    throw new Error("Saved revision does not match the supported page contract");
  return parsed as PreviewSnapshot;
}
