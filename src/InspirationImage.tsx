import { useState } from 'react';

function sizedImage(src: string, width: number) {
  const url = new URL(src);
  url.searchParams.set('auto','format');
  url.searchParams.set('fit','crop');
  url.searchParams.set('w',String(width));
  url.searchParams.set('q','75');
  return url.href;
}

export function InspirationImage({src,alt,className,eager=false}:{src:string;alt:string;className?:string;eager?:boolean}) {
  const [failed,setFailed] = useState(false);
  const stock = src.startsWith('https://images.unsplash.com/');
  if(failed || !src) return <div role="img" aria-label={alt} className={`${className ?? ''} flex items-center justify-center bg-stone-100 text-neutral-600`}><span className="p-4">{alt} — image unavailable</span></div>;
  return <figure className={`${className ?? ''} relative m-0 overflow-hidden`}>
    <img className="h-full w-full object-cover" src={stock?sizedImage(src,960):src}
      srcSet={stock?[360,640,960,1440].map(width=>`${sizedImage(src,width)} ${width}w`).join(', '):undefined}
      sizes={eager?"100vw":"(max-width: 767px) 100vw, 50vw"}
      alt={stock?`Design inspiration: ${alt}`:alt} loading={eager?'eager':'lazy'}
      fetchPriority={eager?'high':'auto'} decoding="async" referrerPolicy="no-referrer"
      onError={()=>setFailed(true)} />
    {stock && <figcaption className="absolute bottom-0 left-0 rounded-tr-lg bg-black/70 px-2 py-1 text-[10px] font-medium text-white">Design inspiration · stock photo</figcaption>}
  </figure>;
}
