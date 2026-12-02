const fs = require('node:fs');
const vm = require('node:vm');

const catalogSource = fs.readFileSync('dist/drape.js', 'utf8');
const catalog = vm.runInNewContext(catalogSource + `
  Object.fromEntries([...drapeModels, ...drapeAccessories].flatMap(model => {
    const sizes = model.sizes ?? [model.id === 'drape-sminkepung' ? 'mini' : 'stor'];
    return sizes.flatMap(size => drapeColors.flatMap(color =>
      [false, true].flatMap(kit => {
        const price = drapeAmount(model, size, kit);
        if (!Number.isSafeInteger(price) || price < 1) return [];
        const variant = [
          kit ? 'Heklepakke' : 'Ferdig heklet',
          model.photo ? '' : size === 'mini' ? 'Mini' : 'Stor',
          color.name
        ].filter(Boolean).join(' · ');
        return [[
          [model.id, size, color.id, kit ? 'pakke' : 'ferdig'].join(':'),
          { name:model.name, variant, price:price * 100, kit }
        ]];
      })
    ));
  }))
`);

fs.writeFileSync('functions/catalog.js', 'export const catalog = ' + JSON.stringify(catalog, null, 2) + ';\n');
