import { navTree, races, slugify } from './wiki';

export type WikiPage = {
  title: string; slug: string; category: string; parent: string | null;
  description: string; content: string[]; tags: string[];
  visibility?: 'public'|'group'|'dm';
};

const special: Record<string, Partial<WikiPage>> = {
  'aurora': {
    description: 'Centrální encyklopedie fantasy světa Aurora.',
    content: [
      'Aurora je samostatný fantasy svět pro Dungeons & Dragons 5e. Je navržen jako živý sandbox, ve kterém mají historie, kosmologie, magie, národy, organizace a rozhodnutí hráčů vzájemně provázané následky.',
      'Současnost používá jako výchozí bod rok 0. Dávné věky začínají přibližně 10 000 000 000 000 let před současností a jejich přesnou podobu lze během vývoje světa dále upravovat.',
      'Tato wiki je zároveň archiv objevů. Část informací může být odemykána skupinám hráčů podle toho, na jaká tajemství během kampaně přijdou.'
    ], tags:['úvod','svět','lore']
  },
  'jak-funguje-svet': {
    description:'Základní principy fungování Aurory.',
    content:['Aurora stojí na fyzické realitě, magii, společnosti, kosmologii a osudu. Každá vrstva má vlastní pravidla, ale navzájem se ovlivňují.','Hráčská rozhodnutí mají skutečné následky. Svět není uzamčený scénář a DM může podle hry měnit politiku, hranice, konflikty i historii.','Výjimky existují, ale musí mít odpovídající zdroj moci, cenu nebo příběhový důvod.'], tags:['základy','principy']
  },
  'fungovani-ras-a-narodu': { title:'Fungování ras a národů', description:'Rozdíl mezi rasou, národem a kulturou.', content:['Rasa určuje původ a základní biologické či nadpřirozené vlastnosti. Národ určuje politickou a kulturní identitu. Jedna rasa proto může mít několik zcela rozdílných národů.','Kultura není absolutní. Jednotlivci mohou odmítat tradice své komunity nebo přijmout zvyky jiného národa.','V D&D 5e adaptaci je příběhová identita oddělená od mechanik, aby byl prostor pro vlastní postavy.'], tags:['rasy','národy','kultura'] },
  'pravidla-spolecnosti': { title:'Pravidla společnosti', description:'Obecné společenské zákonitosti Aurory.', content:['Aurora nemá jeden globální právní systém. Zákony vznikají na úrovni států, měst, cechů, náboženství a dalších mocenských center.','Společenská váha majetku, rodu, víry a magie se liší podle regionu.','Sociální pravidla jsou součástí světa a mohou být zdrojem konfliktů i dobrodružství.'], tags:['společnost','zákony'] },
  'fungovani-sveta-a-jeho-zakonitosti': { title:'Fungování světa a jeho zákonitostí', description:'Fyzické, magické a metafyzické zákony Aurory.', content:['Základní zákony reality jsou pevné; některé je možné dočasně ohnout pomocí silné magie nebo světových artefaktů.','Čas, prostor, hmota, energie a duše tvoří oddělené oblasti zákonitostí.','Čím silnější zásah do reality, tím významnější musí být jeho zdroj a následky.'], tags:['realita','zákony','magie'] },
  'zakladni-principy-dnd-5e-adaptace': { title:'Základní principy D&D 5e adaptace', description:'Jak se Aurora hraje v D&D 5e.', content:['Aurora používá d20 testy, záchranné hody, útoky, akce, bonusové akce, reakce a odpočinky D&D 5e.','Domácí mechaniky používají metry pro vzdálenosti.','Homebrew pravidlo má přednost jen tam, kde výslovně mění základní pravidla systému.'], tags:['D&D 5e','homebrew'] },
  'co-je-mozne': { title:'Co je možné', description:'Hranice možností postav a bytostí.', content:['Magie, artefakty a vyšší bytosti mohou překračovat běžné fyzické limity.','Je možné léčit, měnit podobu, cestovat mezi některými rovinami nebo ovlivňovat počasí, pokud tomu odpovídá moc a mechanika.','Výjimečné činy musí mít ve světě vysvětlitelný původ.'], tags:['pravidla','možnosti'] },
  'co-neni-mozne': { title:'Co není možné', description:'Základní hranice reality Aurory.', content:['Běžná postava nemůže libovolně přepisovat minulost, vytvářet nové světy nebo bez odpovídající moci získat božství.','Cestování časem není bezplatná zkratka a může vytvářet paradoxy.','Některé hranice mohou být překročeny pouze světovými událostmi, artefakty nebo prvotními bytostmi.'], tags:['omezení','realita'] },
  'historie': { description:'Chronologie Aurory od nejstaršího období po rok 0.', content:['Historická osa začíná přibližně 10 000 000 000 000 let před současností. Současný výchozí bod je rok 0.','Historie je modulární a může být během vývoje světa přepsána bez rozbití základních principů Aurory.','Každá velká éra obsahuje vlastní civilizace, konflikty, objevy a následky.'], tags:['historie','časová osa'] },
  'era-bezcasi': { title:'Éra Bezčasí', description:'Období před měřitelným časem.', content:['V Éře Bezčasí neexistoval čas v běžném smyslu. Události nebyly řazeny do klasické minulosti a budoucnosti.','Vznikly první rozdíly mezi bytím, prostorem a identitou.','Pozůstatky tohoto období jsou téměř nepochopitelné a tvoří základ mnoha kosmických záhad.'], tags:['éra','kosmologie'] },
  'era-zrozeni-kosmu': { title:'Éra Zrození Kosmu', description:'Vznik hlavních vrstev reality.', content:['V této éře se oddělily prostor, čas, hmota a energie a vznikly první stabilní světy.','Magie byla vlastností samotné reality, nikoli školou, kterou by bylo možné studovat.','Vznikly základy pozdějších rovin existence.'], tags:['éra','kosmos'] },
  'era-prvnich-bytosti': { title:'Éra Prvních Bytostí', description:'Vznik nejstarších inteligencí Aurory.', content:['První Bytosti vznikaly přímo z prvních vrstev kosmu a předcházely mnoha pozdějším bohům.','Jejich existence vytvořila vzory pro pozdější božstva, titány a elementální síly.','Prameny o této éře si často protiřečí a jejich rozpory mohou být záměrnou součástí lore.'], tags:['éra','Prvotní bytosti'] },
  'era-titanu': { title:'Éra Titánů', description:'Věk titánských mocností a civilizací.', content:['Titánské civilizace patřily mezi první velké mocnosti Aurory. Jejich stavby, magie a technologie dodnes ovlivňují mladší národy.','Titáni nebyli jediný národ; existovalo více kultur s odlišnými principy.','Konec věku vedl k rozsáhlým konfliktům a ztrátě části starého světa.'], tags:['éra','titáni'] },
  'titanske-civilizace': { title:'Titánské civilizace', description:'Kultury a státy titánského věku.', content:['Titánské civilizace se lišily magií, architekturou, správou i vztahem ke kosmu.','Jejich města používala obří konstrukce, runové brány a zdroje energie, které dnes působí jako artefakty.'], tags:['titáni','civilizace'] },
  'valka-titanu': { title:'Válka Titánů', description:'Rozhodující konflikt titánského věku.', content:['Válka Titánů změnila hranice světa a zanechala po sobě ruiny, anomálie a ztracené technologie.','Příčiny války mohou být interpretovány různými frakcemi odlišně.'], tags:['válka','titáni'] },
  'titanske-dedictvi': { title:'Titánské dědictví', description:'Pozůstatky titánských civilizací.', content:['Titánské dědictví zahrnuje stavby, artefakty, jazyky, stroje, runy a znalosti.','Některé pozůstatky jsou aktivní a nebezpečné, jiné čekají na objevení.'], tags:['titáni','artefakty'] },
  'kosmologie': { description:'Světy, dimenze, astrál a vrstvy reality Aurory.', content:['Kosmologie Aurory rozlišuje hmotný svět, astrální prostor, magické roviny, Podsvětí a další specifické světy.','Přechod mezi rovinami vyžaduje konkrétní mechanismus, například portál, rituál nebo mocnou bytost.','Některé dávné události vytvořily nestabilní přechody a anomálie.'], tags:['kosmologie','světy'] },
  'magie': { description:'Magie jako součást struktury Aurory.', content:['Magie je přirozená síla reality a může být vedena pomocí škol, run, krystalů, božské moci nebo vrozených schopností.','Rozlišujeme běžnou, pokročilou, zakázanou a prvotní magii.','Zásahy do prostoru, času, duše a reality jsou vzácné a podléhají přísnějším pravidlům.'], tags:['magie','systém'] },
  'astrologie': { description:'Hvězdné jevy, kalendáře a znamení Aurory.', content:['Astrologie spojuje pohyb nebeských těles, kalendáře, znamení a proroctví.','Různé kultury mohou stejné hvězdy chápat rozdílně.','Silné nebeské jevy mohou být herním spouštěčem událostí.'], tags:['astrologie','hvězdy'] },
  'rasy': { description:'Hlavní rasy světa Aurora.', content:[`Aurora obsahuje ${races.length} hlavních ras a kultur vedených jako samostatná hesla. Každá rasa může mít více národů, regionů a kultur.`], tags:['rasy','národy'] },
};

const raceFlavor: Record<string,string> = {
  'Ašaci':'Ašaci staví na tradici, rodové paměti a pečlivém zachování znalostí.', 'Brolgové':'Brolgové jsou známí komunitní soudržností a úctou k předkům.', 'Butelengové':'Butelengové jsou přizpůsobiví a jejich kultury se silně liší podle prostředí.', 'Cielfani':'Cielfani propojují znalosti, cestování a dlouhodobé plánování.', 'Harpyje':'Harpyje jsou spojeny s výškami, větrem, teritoriem a rodovými tradicemi.', 'Herigei':'Herigei kladou důraz na řád, přesnost a obřadnost.', 'Hobiti':'Hobiti jsou praktičtí, pohostinní a silně rodinně založení.', 'Istreliani':'Istreliani jsou úzce spojeni s mořem, přístavy a obchodem.', 'Kentauři':'Kentauři staví na svobodě, pohybu, rodových stezkách a kmenech.', 'Kudlanky':'Kudlanky budují organizované společnosti s výraznými rolemi a tradicemi.', 'Elfové':'Elfové jsou dlouhověké kultury s rozsáhlými dějinami a různými královstvími.', 'Lidé':'Lidé jsou kulturně nejrozmanitější a vytvářejí mnoho rozdílných států.', 'Ogři':'Ogři kladou v mnoha kulturách důraz na sílu, čest a přežití.', 'Orkové':'Orkové mají válečnické, kmenové i městské tradice.', 'Půlelfové':'Půlelfové často propojují dva nebo více kulturních světů.', 'Satyři':'Satyři mají silný vztah k přírodě, hudbě, slavnostem a svobodě.', 'Severské gorily':'Severské gorily jsou odolné kultury severu s důrazem na rod a přežití.', 'Skřeti':'Skřeti jsou vynalézaví a dobře využívají omezené zdroje.', 'Tan-Tani':'Tan-Tani jsou pohyblivé kultury spojené s cestováním a obchodem.', 'Trpaslíci':'Trpaslíci mají hlubokou tradici kovářství, rodů a podzemních měst.', 'Vampýři':'Vampýři jsou nadpřirozené populace se složitou hierarchií a vztahy ke krvi.', 'Zongorgové':'Zongorgové mají silně lokální kultury a výrazné tradice přežití.'
};

function generic(title:string,parent:string|null){ return [parent?`Stránka je součástí sekce „${parent}“ encyklopedie Aurory.`:'Stránka je samostatnou částí encyklopedie Aurory.',`${title} je součástí živého lore Aurory. Obsah propojuje svět, historii, kulturu, pravidla a dobrodružství.`,`DM může stránku rozšířit podle kampaně. Události vzniklé ve hře mohou vytvořit nový kanon.`]; }
function makeRace(name:string):WikiPage{return {title:name,slug:slugify(name),category:'SVĚT A LORE',parent:'Rasy',description:`Rasa ${name} ve světě Aurora.`,content:[raceFlavor[name]||`${name} patří mezi hlavní rasy Aurory.`,'Historie: původ a vývoj této rasy je propojen s dějinami světa.','Kultura: různé národy této rasy mohou mít odlišné hodnoty, víru i společenské normy.','Jazyky: rasa může používat vlastní jazyk nebo více nářečí podle regionu.','D&D 5e: mechanické vlastnosti se vedou odděleně, aby mohl hráč přizpůsobit původ postavy kampani.','DM: žádný rasový stereotyp není absolutní.'],tags:['rasa','národ','D&D 5e']};}

const pages:WikiPage[]=[];
for(const cat of navTree){
  pages.push({title:cat.title,slug:slugify(cat.title),category:cat.title,parent:null,description:`Hlavní oblast: ${cat.title}.`,content:generic(cat.title,null),tags:[cat.title]});
  for(const sub of cat.children){
    pages.push({title:sub.title,slug:slugify(sub.title),category:cat.title,parent:cat.title,description:`Sekce ${sub.title} v oblasti ${cat.title}.`,content:generic(sub.title,cat.title),tags:[cat.title,sub.title]});
    for(const child of sub.children){
      pages.push({title:child,slug:slugify(child),category:cat.title,parent:sub.title,description:`Heslo ${child} ve světě Aurora.`,content:generic(child,sub.title),tags:[cat.title,sub.title,child]});
    }
  }
}
for(const [slug,s] of Object.entries(special)){
  const i=pages.findIndex(p=>p.slug===slug);
  if(i>=0) pages[i]={...pages[i],...s,content:s.content??pages[i].content,description:s.description??pages[i].description,tags:s.tags??pages[i].tags};
}
for(const r of races){const slug=slugify(r);const i=pages.findIndex(p=>p.slug===slug); if(i>=0) pages[i]=makeRace(r); else pages.push(makeRace(r));}

// Additional explicit principles.
const extra = [
  ['Základní principy D&D 5e adaptace','DM A HERNÍ SYSTÉMY','D&D 5e'],['Fungování ras a národů','SVĚT A LORE','Národy a kultury'],['Pravidla společnosti','SVĚT A LORE','Národy a kultury'],['Fungování světa a jeho zákonitostí','SVĚT A LORE',null],['Co je možné','DM A HERNÍ SYSTÉMY','Světová pravidla'],['Co není možné','DM A HERNÍ SYSTÉMY','Světová pravidla']
] as [string,string,string|null][];
for(const [title,category,parent] of extra){const slug=slugify(title); if(!pages.some(p=>p.slug===slug)) pages.push({title,slug,category,parent,description:`${title} pro Auroru.`,content:generic(title,parent),tags:[category,parent||'']});}

export const allPages=pages.filter((p,i,a)=>a.findIndex(x=>x.slug===p.slug)===i);
export const pageMap=new Map(allPages.map(p=>[p.slug,p]));
export function getStaticPage(slug:string){return pageMap.get(slug)||null;}
export function searchStaticPages(q:string){const s=q.trim().toLowerCase(); if(!s)return []; return allPages.filter(p=>`${p.title} ${p.description} ${p.content.join(' ')} ${p.tags.join(' ')}`.toLowerCase().includes(s)).slice(0,60);}
