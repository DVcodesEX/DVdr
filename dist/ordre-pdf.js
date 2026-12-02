function createOrderPdf({customer, lines, total, date}) {
  const objects = ['', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
  // The same By Tuva signature used in the shop header, as a monochrome PDF mask.
  const signatureMask = `78daed5a3baedc36141d81054b6605e136d2694b29538503b870992d0970e1325b5090222d0d373440ebe67e285194a87954
242440f054189e27e990bcf79cfb9b793cdeaff7eb3fbd3a80781d05f01a0eefead004d2134a78b144cb4615f0f5629fd0ba
95a32339787ddccd5660acddb42feeedb7f209c0bf58c1377819e089cf87c3f334a098e41f17ebf7c843fd9b27c2e5460230
d3817f10410d6fdb76ea084043ddb4be8571b8e9514d6c9faac5da78eb60926d7468e28a55c6461dfa64921d4a23df64bde7
c3328adba068c4f8b2833ea01cfaa78f351474dea4da50f8e02e545088b6836ed1213d4a50be8262896e7a6a334b200b8f15
14b6ac690a819699298e285134c7261bdbd8f2a4179e7b4f5b7672df443a37f1b11e7b146223a234f19fed2a7429513a1190
6ba22edb55e852ea480183b609801f95c32b288d1b19b94900427d5f4319ab0aad5e3f2dc7da104cfca69aa89b0cc9db2e09
a6e3a31eb98e55c0db2e09a6f894666a46490b6e08f6dcefefb59664415721980dcd2836d1a5428dbe1d65a64b851ace37a3
c8a3ba468d36016415a0866bb78676ba304a3f1d32a98d2efc68ad5e6a14c09aeba1b6403b5d20abafcec776d2d99a094e08
4048e76acb9e1000934e416dd9130260d2996a85714200127aab01b6f7a76254075566b40b806394a99aa531032c9c7055b3
9c1000914ed50baf1302a0c468ebedc209016062ec0f5a97130270c11ed5a3ba5d00eeeb61037442002fda9a6a09640f3b92
83235565d493dfcc586f80a6560138a67adc97c6e0fbaa02aa79849868b67634d263552bf59ab19889bb45939b4d7ee3e732
8f741514d8a2f4df411a129fecdfc5520096a014aff16b122fd9f2f35092ce49b11b52c5aba6b222e166cff8b9f0233eef3b
9eb915636e70f13b9532e218c33e1714969db71b9431877b3e428efb7a83c2a8c4672cb54d81b284105a838f90099b7aaf71
668ea0044ea325cad2ff28488ff5b190912ce31614dc95a2eeae60c6227e3ab484bd50c848e5e259a7929ed26859a72c5620
14fe903b5fce23a9311d66143493418412255b01e443b742f1f332b2213e21f2c2c2d280ecf2163e481f54369b78272e6585
906160cbd9a92e387c903ee86c36587c2c2bf741ce4696eb635d7084323ef8d06b19f1666565e0ad0e5dee5787a21a4b28f4
9a5d504446bcd93ece52430f73edc5514d8d45352628ec891e4a2af1324ea8cb28a3663d12b81e37a42314fee04a19898f21
ccd5164a48c35c79cd7133671ce40bbdd64129233e96789f49dfff15c8f722003b6c4b2e441129a1097ec8f7142c351fd76c
34bf8a73fde6862de9f0716295a6cdff9265c41b92951dbed9c1070e8dbdd8ecb9251d06271ba4a65231afc0ac97952934e3
5adcdb821c74473a2d2896f41af30afcff5ede21f94cb8a591febf4ec059346805d20d3d9336c83262eaf2cadc1a9bc83141
661c26ec4887f789ba144f13b49b516465f31df823794d4a2feb77c59265147c6198f5b80439a962ed37e08f640d0bd3aaea
5b910e8f81909829875949e2cc91fcc4e1e90fe08fe4fbfe6b5cb53dab3207f7cf5b8567127db7a058cecaf069e21729d3c0
9f715569adea7c6014da760a994946431a5d215326b60936da1d7c8a2b17d9551e1ce9c05812cd1697a5585a121294ccf510
45c3c7b07a79453a8a1bb4d5698ea88b8c3af89de818f175dabb0e186e6812be702d930e4d8a6b29f83ccdb1d0cc534905bf
79f231a2d0f2c8923eeab06249261d4664443160e29c494c4cc7321311c3794421bf230a46879043eb8a74d87ba27cec64be
cd7f936c4459395a62c9806fd23de39150b42fd857e8e8064471d12e9509739ffc80a52cb1e469023f6f3c9e1e5196709649
a758ca1d9766eb6cc46e1d2d65323c8a341ec1d1e973b79a49a7d1426ac238d22f759f4b28e83d44c1f84d9b90126ee23ac8
ef4847e508dd79bae526ab046d81fb47145cd9783695a130d5ad46b639c1f522f76955254a7c0e64773b92428d7721cda619
65d5482c05380790f880d2f2e4567487a7a062be48fa00a90f63aee916e34e32e7cb2940721a59d4a3bb00e6916452783e79
269d95c92ac59650f8cf448ab9964bf3440279c4ae12d9b8cc2cbd34e6b962503057e64f7a3fe4829b77a4c2aea6eb64afe4
cd65093da34cc9a0f86f7c31615b56d1c32a4b0b0b34ef420c6a0e5ab1252b2d3675656998da5209bcbade17cf5555b7f0b0
83b01d9ce53c7d308e9f496721c761bf29d5c416fda36810b6ddebdcf32d1ef79b0eebedaf7cd27226f37035b3689ed4a507
57fd056c0acce69937b759b9871cce0e2a245eaad577921a360566eb9cae5b7fb993c365fbb843c307af8b26d87d831dafdf
46d19bb61e73dae97107269fb21fa79c767adc81c9a7dc0a6e2e9e1e77609e84e24b63840da7a7862ea87264d287154a6ca6
6e577e8587fdad3f8f32969361a448d69e0eed28db2954fe936a95911b766358d73c9f2b873a65230ae7517eac58fbf9b87a
497d78f1eaa859bb8ca2e1cc94efc5105d5fffad07d671e63a4aefcf0ccb5f8cbfadbfeea2e1c4b0fc38969ffab6e8c8d1d3
e39fc8a832cbbd2e80d4575e77f40d32a2bef2ba00a8819daed3e5718300e834e6b20048ced76544fbb82e006e302f0b80f2
d9750110020c37d0e5ba003a9ee4dd115dae0b8010ae0b8048775d0044baff21756f41813b047043ec767750f721e3d2cb28
7790ae833b4847bf3bbc4e3a4271d751e2996fd70f03433cf3edfa0b14759d742a9ef949c70b141bef4071e10e14f0d75126
7dddd18faef597a46fa23cae5ff5efedcfa3841b50dc0dc62d869b5732ec1d077abfdeaf7fe7fa1b4dc93301>`;
  const signature = objects.push('<< /Type /XObject /Subtype /Image /Width 556 /Height 193 ' +
    '/ImageMask true /Decode [1 0] /Filter [/ASCIIHexDecode /FlateDecode] /Length ' +
    signatureMask.length + ' >>\nstream\n' + signatureMask + '\nendstream');
  const pages = [];
  let stream, y;

  function escapePdf(value) {
    return String(value).replace(/\s/g, ' ').replace(/[’‘]/g, "'").replace(/[–—]/g, '-')
      .replace(/[^\x20-\x7e\xa0-\xff]/g, '?').replace(/[\\()]/g, '\\$&')
      .replace(/[\xa0-\xff]/g, char => '\\' + char.charCodeAt(0).toString(8));
  }

  function text(value, x, position, size = 11, bold = false) {
    stream += 'BT /F' + (bold ? '2' : '1') + ' ' + size + ' Tf 1 0 0 1 ' + x + ' ' + position +
      ' Tm (' + escapePdf(value) + ') Tj ET\n';
  }

  function finishPage() {
    stream += '0.28 0.12 0.20 rg\n';
    text('By Tuva | Bestillingsforespørsel', 48, 36, 9);
    text('Side ' + (pages.length + 1), 502, 36, 9);
    const content = objects.push('<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream');
    pages.push(objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
      '/Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Signature ' + signature +
      ' 0 R >> >> /Contents ' + content + ' 0 R >>'));
  }

  function startPage() {
    stream = '0.97 0.94 0.91 rg 0 731 595 111 re f\n0.28 0.12 0.20 rg\n';
    stream += 'q 0.26 0.15 0.10 rg 122 0 0 42 46 776 cm /Signature Do Q\n';
    text('Bestillingsforespørsel', 48, 756, 14);
    text(date, 400, 756, 10);
    y = 701;
  }

  function write(value, bold = false) {
    const chunks = String(value).match(/.{1,68}(?:\s|$)|.{1,68}/g) || [''];
    for (const chunk of chunks) {
      if (y < 74) {
        finishPage();
        startPage();
      }
      text(chunk.trim(), 48, y, 11, bold);
      y -= 18;
    }
  }

  startPage();
  write('Kontakt og levering', true);
  for (const field of customer) write(field);
  y -= 14;
  write('Ordreoversikt', true);
  for (const line of lines) write(line);
  y -= 14;
  write('Frakt avklares før betaling.');
  write('Delsum: ' + total, true);
  y -= 12;
  write('Tilgjengelighet og betaling bekreftes på e-post.');
  finishPage();

  objects[0] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[1] = '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + pages.map(id => id + ' 0 R').join(' ') + '] >>';
  let pdf = '%PDF-1.4\n';
  const offsets = ['0000000000 65535 f \n'];
  objects.forEach((object, index) => {
    offsets.push(String(pdf.length).padStart(10, '0') + ' 00000 n \n');
    pdf += (index + 1) + ' 0 obj\n' + object + '\nendobj\n';
  });
  const xref = pdf.length;
  pdf += 'xref\n0 ' + offsets.length + '\n' + offsets.join('') +
    'trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return new File([pdf], 'By-Tuva-bestilling.pdf', {type:'application/pdf'});
}
