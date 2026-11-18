import { isCmsImageSource } from './image-policy.js';

export const emptySeo = () => ({title:'',description:'',socialTitle:'',socialDescription:'',socialImage:null,noIndex:false});
export function normalizeSeo(value) {
    const result=emptySeo();
    if (!value || typeof value !== 'object' || Array.isArray(value)) return result;
    for (const key of ['title','description','socialTitle','socialDescription']) if (typeof value[key] === 'string') result[key]=value[key];
    result.noIndex=value.noIndex === true;
    const image=value.socialImage;
    result.socialImage=image && typeof image === 'object' && !Array.isArray(image) && isCmsImageSource(image.src) && typeof image.alt === 'string' ? {...image} : null;
    return result;
}
export function normalizeTaxonomyIds(value) {
    return Array.isArray(value) ? [...new Set(value.filter(id=>typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)))] : [];
}
