// Every venue category has exactly one home. Experience filters may overlap.
export const interests=[
 ['coffee','Cafés & bakeries','Café|Bakery'],
 ['history','Heritage','Fort|Stepwell|Palace|Monument|Garden tomb|Archaeological park|Observatory|Memorial|War memorial'],
 ['green','Nature','Garden|Park|Forest|Lake|Sanctuary|Nature reserve|Promenade|Zoo'],
 ['food','Restaurants','Restaurant|Dining district|Dhaba|Heritage hotel'],
 ['markets','Shopping','Market|Craft market|Shopping district|Mall|Village'],
 ['street','Street food','Street food|Street food district'],
 ['art','Museums & art','Museum|Gallery|Cultural centre|Science centre|Planetarium|Street art'],
 ['movies','Cinemas','Cinema'],
 ['games','Games & rides','Theme park|Water park|Arcade|Escape room|Trampoline park|Snow park|Go-karting'],
 ['faith','Sacred places','Temple|Gurudwara|Church|Mosque|Shrine|House of worship'],
 ['shows','Live & nightlife','Live music|Bar|Nightclub|Theatre|Auditorium|Theatre district'],
 ['events','Sports & events','Stadium|Cricket stadium|Convention centre']
].map(([key,label,items])=>({key,label,categories:items.split('|')}))

export const interestFor=hash=>interests.find(g=>hash.replace('%2F','/')==='#Explore/'+g.key)
