export type PublicPage = { slug: string; title: string; description: string };
export const siteOrigin = 'https://www.amjconsterior.in';
export const basePages: PublicPage[] = [
  {slug:'/',title:'Interior Design, Construction & Renovation in Hassan',description:'AMJ Consterior provides interior design, construction and renovation services in Hassan and Alur, Karnataka. Explore design ideas and request a consultation.'},
  {slug:'/design-ideas',title:'Interior Design Ideas',description:'Explore kitchen, bedroom, living room and storage design ideas with AMJ Consterior.'},
  {slug:'/knowledge-center',title:'Interior Design & Renovation Guides',description:'Practical design, materials and renovation guidance from AMJ Consterior.'},
  {slug:'/get-quote',title:'Request a Project Consultation',description:'Discuss your interior, construction or renovation project with AMJ Consterior.'},
  {slug:'/privacy-policy',title:'Privacy Notice',description:'How enquiry information is used and how to contact AMJ Consterior about privacy.'},
];
export function structuredData(page: PublicPage) {
  return {'@context':'https://schema.org','@graph':[
    {'@type':'WebSite','@id':siteOrigin+'/#website',url:siteOrigin+'/',name:'AMJ Consterior',inLanguage:'en'},
    {'@type':'LocalBusiness','@id':siteOrigin+'/#business',name:'AMJ Consterior',url:siteOrigin+'/',telephone:'+91-9611278818',email:'amjconsterior@gmail.com',address:{'@type':'PostalAddress',streetAddress:'1st & 2nd Floor, Annajigowda Complex, B. M Road',addressLocality:'Alur',addressRegion:'Karnataka',postalCode:'573213',addressCountry:'IN'},areaServed:[{'@type':'City',name:'Hassan'},{'@type':'Place',name:'Alur, Karnataka'}]},
    {'@type':'WebPage',url:siteOrigin+page.slug,name:page.title+' | AMJ Consterior',description:page.description,isPartOf:{'@id':siteOrigin+'/#website'},about:{'@id':siteOrigin+'/#business'}},
  ]};
}
