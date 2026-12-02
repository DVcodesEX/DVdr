const drapeColors = [
  {id:'krem', name:'Krem', swatch:'#f1e5cf'},
  {id:'lys-beige', name:'Lys beige', swatch:'#d6b792'},
  {id:'taupe', name:'Taupe', swatch:'#928073'},
  {id:'espressobrun', name:'Espressobrun', swatch:'#493026'},
  {id:'sort', name:'Sort', swatch:'#252321'}
];

const drapeModels = [
  {
    id:'drape', image:'veske', name:'Drop-veske', category:'Vesker', color:'sort',
    description:'Myk hverdagsveske med sidefolder, integrert hank og små gullringer.',
    sizes:['mini','stor'], prices:{mini:990,stor:1990}
  },
  {
    id:'drape-clutch', image:'clutch', name:'Drop-clutch', category:'Vesker', color:'espressobrun',
    description:'Lav, avrundet clutch med jevn heklet front, dype sideinnbrett og glidelås i gulltoner.',
    sizes:['mini','stor'], prices:{mini:499,stor:699}
  },
  {
    id:'drape-sminkepung', image:'sminkepung', name:'Drop-sminkepung', category:'Mapper', color:'krem',
    description:'En liten sminkepung med rund bunn og myke sidefolder.', price:499
  },
  {
    id:'drape-toalettmappe', image:'toalettmappe', name:'Drop-toalettmappe', category:'Mapper', color:'espressobrun',
    description:'En romslig toalettmappe med fyldig bunn, formede sidefolder og glidelås.',
    price:699
  }
];

const drapeAccessories = [
  {id:'drape-lommebok', name:'Drop-lommebok', price:99, color:'espressobrun',
    photo:'drape-bilder/lommebok.webp', description:'Liten lommebok med gullglidelås, champagnefarget silkefôr og kortlomme.'},
];

const drapeFamilies = [
  [drapeModels[0]],
  [drapeModels[1]],
  [drapeModels[2], drapeModels[3]]
];

const drapeKitPrices = {
  drape:{mini:649,stor:849},
  'drape-clutch':{mini:399,stor:499},
  'drape-sminkepung':{mini:349},
  'drape-toalettmappe':{stor:449}
};

function drapeAmount(model, size, kit = false) {
  return kit ? drapeKitPrices[model.id]?.[size] : (model.prices?.[size] ?? model.price);
}

function drapePrice(model, size, kit = false) {
  const amount = drapeAmount(model, size, kit);
  return new Intl.NumberFormat('nb-NO').format(amount) + ' kr';
}

function drapeFamilyPrices(family) {
  return 'Mini ' + drapePrice(family[0], 'mini') + ' · Stor ' + drapePrice(family.at(-1), 'stor');
}

function drapePairImage(family) {
  const group = family.length > 1 ? 'mappe' : family[0].image;
  return 'drape-bilder/par-' + group + '.webp';
}

const drapeViews = [
  {id:'forfra', name:'Forfra', description:'sett forfra'},
  {id:'skra', name:'På skrå', description:'sett på skrå'},
  {id:'apen', name:'Se silkefôret', description:'åpen med champagnefarget silkefôr og en liten rund By Tuva-skive i gulltoner'},
  {id:'hand', name:'I hånden', description:'holdt i hånden'}
];

function drapeImage(model, color = model.color, view = 'forfra', size = 'stor') {
  if (model.photo) {
    const photo = color === model.color ? model.photo : model.photo.replace('.webp', '-' + color + '.webp');
    return photo + '?v=signatur';
  }
  const folder = model.image === 'clutch' ? 'clutch-' + size :
    (model.sizes && size === 'mini' ? 'mini' : model.image);
  const photo = 'drape-bilder/' + folder + '/' + color + '-' + view + '.webp';
  return view === 'apen' || model.image === 'clutch' ? photo + '?v=signatur' : photo;
}

function drapePage(model) {
  return 'veske.html?modell=' + model.id;
}
