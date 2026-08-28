export const races = [
  'Ašaci','Brolgové','Butelengové','Cielfani','Harpyje','Herigei','Hobiti','Istreliani','Kentauři','Kudlanky','Elfové','Lidé','Ogři','Orkové','Půlelfové','Satyři','Severské gorily','Skřeti','Tan-Tani','Trpaslíci','Vampýři','Zongorgové'
] as const;

export const navTree = [
  {
    title: 'SVĚT A LORE', children: [
      { title: 'Kartografie', children: ['Kontinenty','Oblasti','Lokace','Přírodní lokace','Mapy','Geografické záhady'] },
      { title: 'Historie', children: ['Zrození','Titáni','Rozlomení','Civilizace','Konflikty','Nový věk'] },
      { title: 'Národy a kultury', children: ['Rasy','Národy','Kultura','Jazyky','Heraldika','Společenské systémy'] },
      { title: 'Náboženství a kosmologie', children: ['Náboženství','Kosmologie','Astrologie','Bohové a vyšší bytosti','Život a smrt','Tajemství'] },
    ]
  },
  {
    title: 'BESTIÁŘ A VÝBAVA', children: [
      { title: 'Bestiář', children: ['Démoni','Draci','Nemrtví','Elementálové','Monstra','Unikátní bytosti'] },
      { title: 'Zbraně a zbroje', children: ['Zbraně','Zbroje','Štíty','Pokrývky hlavy','Oblečení','Doplňky'] },
      { title: 'Magické předměty', children: ['Typy předmětů','Magická rarita','Zdroje magie','Pekelná a démonická výbava','Dračí výbava','Titánská výbava'] },
      { title: 'Artefakty a dědictví', children: ['Artefakty','Dědictví','Relikvie','Prokleté předměty','Legendární předměty','Unikátní předměty'] },
      { title: '1d100', children: ['1d100 Loot','Náhodné předměty','Náhodný loot','Náhodné odměny','Wild Magic'] },
    ]
  },
  {
    title: 'FAKCE A SPOLEČNOST', children: [
      { title: 'Organizace', children: ['Vojenské organizace','Magické organizace','Obchodní organizace','Výzkumné organizace','Dobrodružné organizace','Mezinárodní organizace'] },
      { title: 'Řády a cechy', children: ['Řády','Cechy','Tajné společnosti','Bratrstva','Sesterstva','Kulty'] },
      { title: 'Státy a říše', children: ['Monarchie','Republiky','Městské státy','Kmenové svazy','Neutrální státy','Zaniklé státy'] },
      { title: 'Společnost', children: ['Právo','Ekonomika','Šlechta','Armády','Zločin','Každodenní život'] },
      { title: 'DM frakce', children: ['Spojenci','Nepřátelé','Neutrální frakce','Tajné frakce','Frakční konflikty','Frakční reputace'] },
    ]
  },
  {
    title: 'DM A HERNÍ SYSTÉMY', children: [
      { title: 'DM CENTRÁLA', children: ['Správa kampaně','NPC','DM Nástroje','Materiály','Kampaně Aurora','Správa světa'] },
      { title: 'D&D 5e', children: ['Postavy','Boj','Kouzla','Statblocky','Pravidla hry','Domácí pravidla'] },
      { title: 'Magie', children: ['Základy magie','Školy magie','Pokročilá magie','Magické rituály','Magické anomálie','Magické technologie'] },
      { title: 'Světová pravidla', children: ['Realita','Život a smrt','Cestování','Proroctví a osud','Co je možné','Co není možné'] },
      { title: 'DM Generátory a tabulky', children: ['Generátory','Tabulky','Encountery','Náhodné události','Questy','Loot tabulky'] },
    ]
  }
] as const;

export function slugify(value: string) {
  return value
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

export const pageIntro: Record<string,string> = {
  'jak-funguje-svet': 'Základní vysvětlení pravidel a principů, podle kterých Aurora funguje.',
  'kosmologie': 'Přehled světů, dimenzí, rovin a kosmických zákonitostí Aurory.',
  'magie': 'Magie v Auroře je součástí struktury světa a může ovlivnit jeho dějiny.',
  'historie': 'Historie Aurory sahá do nesmírně vzdálené minulosti. Současnost je označena rokem 0.',
};
