import photos from '../../data/bike-buyer/editorial-media-20261203.json';
import type {HeroPhoto} from '../components/bike-buyer/HeroPhotoCarousel';

// Wide photographs fill the hero; the portrait Yamaha is retained in editorial sections.
export const heroPhotoIds=['stock-triumph-brighton','stock-honda-cm125','stock-ktm-duke390','stock-kawasaki-forest','stock-kawasaki-street'] as const;
export const heroPhotos:readonly HeroPhoto[]=heroPhotoIds.flatMap(id=>{
 const photo=photos.find(asset=>asset.id===id);
 return photo&&photo.generated===false&&photo.usage==='licensed-stock-photograph'&&photo.sourceKind==='photograph'
  ?[{id:photo.id,src:photo.path,width:photo.width,height:photo.height,alt:photo.alt,caption:photo.caption}]:[];
});
