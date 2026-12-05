/**
 * Petit script de démarrage, avant le premier rendu du corps. Il pose des
 * attributs sur <html> que le CSS lit :
 *
 * - data-js : les onglets et les poses de dessins peuvent compter sur le script ;
 * - data-impression : « cours » tant que la feuille du hero n'a pas été
 *   imprimée pendant la session, « deja » sinon (ou en mouvement réduit) ;
 * - data-compteur : « anime » quand le compteur peut être collant ;
 * - data-arrivee : « recto » quand on revient de la face Tech par « Le recto ».
 *   Le volet couvre l'accueil dès le premier rendu puis se retire ; le hero
 *   est alors montré déjà imprimé.
 *
 * Sans JavaScript, aucun attribut : tout s'affiche dans son état final.
 */
const script = `(function(){var d=document.documentElement;d.setAttribute('data-js','');try{
var calme=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var deja=false;
try{deja=sessionStorage.getItem('bc-hero-vu')==='1';}catch(e){}
d.setAttribute('data-impression',(calme||deja)?'deja':'cours');
if(!calme&&window.innerWidth>900&&window.innerHeight>=600){d.setAttribute('data-compteur','anime');}
}catch(e){d.setAttribute('data-impression','deja');}
try{var p=sessionStorage.getItem('bc-passage');if(p&&p.indexOf('recto:')===0){sessionStorage.removeItem('bc-passage');
if(location.pathname==='/'&&Date.now()-Number(p.slice(6))<8000&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
d.setAttribute('data-arrivee','recto');d.setAttribute('data-impression','deja');
['fraunces','instrument-sans'].forEach(function(n){var l=document.createElement('link');l.rel='preload';l.as='font';l.type='font/woff';l.crossOrigin='';l.href='/tech/assets/fonts/'+n+'.woff';document.head.appendChild(l);});
var fin=function(){d.removeAttribute('data-arrivee');document.removeEventListener('animationend',ecoute);};
var ecoute=function(e){if(e.animationName==='passage-sort-droite')fin();};
document.addEventListener('animationend',ecoute);window.setTimeout(fin,1500);}}}catch(e){}})();`;

export function BootScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
