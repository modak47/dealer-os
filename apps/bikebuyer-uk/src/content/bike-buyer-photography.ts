import photos from '../../data/bike-buyer/editorial-media-20261203.json';
import originalMedia from '../../data/bike-buyer/media-provenance.json';
import type {HeroPhoto} from '../components/bike-buyer/HeroPhotoCarousel';

// The original Triumph leads the rotation; the portrait Yamaha stays in editorial sections.
export const heroPhotoIds=['hero-triumph-street-twin-photo','stock-triumph-brighton','stock-honda-cm125','stock-ktm-duke390','stock-kawasaki-forest','stock-kawasaki-street'] as const;
export const heroPhotos:readonly HeroPhoto[]=heroPhotoIds.flatMap(id=>{
 if(id==='hero-triumph-street-twin-photo'){
  const photo=originalMedia.find(asset=>asset.id===id);
  return photo&&'generated'in photo&&photo.generated===false&&'usage'in photo&&photo.usage==='source-photograph'
   ?[{id:photo.id,src:photo.path,width:photo.width,height:photo.height,alt:'Red Triumph Street Twin photographed beside a flint wall',caption:'Purchase archive: Triumph Street Twin.'}]:[];
 }
 const photo=photos.find(asset=>asset.id===id);
 return photo&&photo.generated===false&&photo.usage==='licensed-stock-photograph'&&photo.sourceKind==='photograph'
  ?[{id:photo.id,src:photo.path,width:photo.width,height:photo.height,alt:photo.alt,caption:photo.caption}]:[];
});
