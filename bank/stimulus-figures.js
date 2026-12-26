/* Filipino stimuli v4.2.1
   Original visual renditions for the quiz and report. Coordinates start at the top left. */
globalThis.ls1FilipinoFigures = (() => {
  const width = 320;
  const ink = '#182837';
  const blue = '#185a81';
  const pale = '#eaf3f8';
  const white = '#ffffff';
  const red = '#b12334';

  function figure(height, description, draw) {
    return {width, height, description, draw};
  }

  function circle(path, x, y, radius, style) {
    const points = Array.from({length:32}, (_, i) => {
      const angle = i * Math.PI / 16;
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
    path(points, {...style, closed:true});
  }

  function arrow(path, start, tip, color) {
    const angle = Math.atan2(tip[1] - start[1], tip[0] - start[0]);
    const wings = [-0.7, 0.7].map(offset => [
      tip[0] - 17 * Math.cos(angle + offset),
      tip[1] - 17 * Math.sin(angle + offset),
    ]);
    path([start,tip], {stroke:color, weight:5});
    path([wings[0],tip,wings[1]], {stroke:color, weight:5});
  }

  function map(title, place, left) {
    const edge = left ? 38 : 214;
    return figure(148, title + '. Mula sa puwesto na may markang Narito ka, may palasong nakaturo ' +
      (left ? 'pakaliwa' : 'pakanan') + ' papunta sa ' + place + '.', ({box,label,path}) => {
      label(title, 15, 24, 16, true);
      box(14, 38, 292, 85, pale);
      box(18, 48, 108, 63, white);
      box(194, 48, 108, 63, white);
      box(edge, 51, 70, 4, blue);
      label(place, edge - 2, 76, 13, true);
      label('Narito ka', left ? 218 : 45, 76, 13);
      arrow(path, [left ? 240 : 71,96], [left ? 79 : 248,96], blue);
      label('Pasilyo', 138, 138, 12);
    });
  }

  function form(title, fields, {note = '', submit = false} = {}) {
    const height = 55 + fields.length * 48 + (note || submit ? 37 : 0);
    const description = title + '. Mga kahong pupunan: ' + fields.join(' at ') + '.' +
      (note ? ' ' + note : '') + (submit ? ' May pindutang Submit.' : '');
    return figure(height, description, ({box,label}) => {
      box(12, 9, 296, height - 18, pale);
      label(title, 24, 34, 16, true);
      fields.forEach((field, i) => {
        const y = 43 + 48 * i;
        label(field, 24, y + 13, 13);
        box(24, y + 19, 272, 22, '#96b3c5');
        box(25, y + 20, 270, 20, white);
      });
      if (note) label(note, 24, height - 24, 12);
      if (submit) {
        box(24, height - 44, 76, 27, blue);
        label('Submit', 42, height - 26, 12, true, white);
      }
    });
  }

  // Original teaching examples. No form is interactive or collects personal data.
  const navy='#153451',teal='#106354',mint='#e1f5ed',gold='#ffcc51',
    paper='#fff6df',coral='#cd493d',brown='#894728',aqua='#6ed6c2';
  const poly=(g,p,fill)=>g.path(p,{fill,closed:true});
  const line=(g,p,stroke=ink,weight=2)=>g.path(p,{stroke,weight});
  const dot=(g,x,y,r,fill)=>circle(g.path,x,y,r,{fill});
  function text(g,rows,x,y,size=16,gap=21,bold=false,color=ink){
    rows.forEach((s,i)=>g.label(s,x,y+i*gap,size,bold,color));
  }
  function band(g,title,color=navy){
    g.box(0,0,320,35,color);g.label(title,12,24,16,true,white);
  }
  function card(title,rows){
    const h=56+rows.length*22;
    return figure(h,title+'. '+rows.join(' '),g=>{
      g.box(0,0,320,h,paper);band(g,title,teal);
      text(g,rows,14,61,16,22);
    });
  }
  function letter(sender,recipient,rows){
    return figure(183,'Liham ni '+sender+' para sa '+recipient+'. '+rows.join(' ')+'. Blangko ang mensahe.',g=>{
      g.box(0,0,320,183,pale);
      band(g,'Liham ni '+sender);
      g.box(271,8,32,20,paper);
      line(g,[[271,8],[287,21],[303,8]],navy);
      g.label('Para sa '+recipient,13,59,15,true,navy);
      text(g,rows,13,83,15,20);
      g.box(11,116,298,56,white);
      g.box(22,127,2,16,teal);
      for(const y of [145,162])g.box(22,y,274,1,'#aec9d4');
    });
  }
  function book(g,x,y){
    for(const d of [-1,1]){
      poly(g,[[x,y-13],[x+35*d,y-21],[x+35*d,y+21],[x,y+29]],gold);
      poly(g,[[x+2*d,y-16],[x+30*d,y-23],[x+30*d,y+16],[x+2*d,y+23]],white);
      for(const t of [-8,0,8])line(g,[[x+7*d,y+t],[x+24*d,y+t-4]],blue,1.7);
    }
  }
  function bin(g,x,y){
    g.box(x-8,y-6,16,6,teal);g.box(x-26,y,52,7,teal);
    poly(g,[[x-22,y+10],[x+22,y+10],[x+17,y+56],[x-17,y+56]],teal);
    for(const dx of [-9,0,9])g.box(x+dx-1,y+17,3,32,aqua);
  }
  function flags(g){
    for(let i=0;i<10;i++)poly(g,[[i*32,0],[i*32+32,0],[i*32+16,15+10*Math.sin(i*Math.PI/9)]],[gold,coral,teal,blue][i%4]);
  }
  // Geometric samples have no assigned tribe, sacred meaning or named tradition.
  function weave(g,y){
    g.box(0,y,320,58,brown);
    for(let i=0;i<10;i++){
      const x=16+i*32;
      poly(g,[[x,y+5],[x+16,y+29],[x,y+53],[x-16,y+29]],i%2?gold:paper);
      poly(g,[[x,y+15],[x+9,y+29],[x,y+43],[x-9,y+29]],i%2?teal:coral);
    }
    for(const dy of [2,54])g.box(0,y+dy,320,2,gold);
  }
  function speaker(title,words,role,sad=false){
    return figure(170,title+'. '+role+' “'+words.join(' ')+'”',g=>{
      g.box(0,0,320,170,mint);band(g,title,teal);
      g.box(103,51,207,84,white);
      poly(g,[[104,95],[86,110],[104,112]],white);
      text(g,words,114,76,15,21,true,navy);
      dot(g,52,84,29,navy);dot(g,52,90,25,'#edb27d');
      for(const d of [-1,1])dot(g,52+d*10,88,2.5,ink);
      line(g,[[45,103],[52,sad?100:106],[59,103]]);
      poly(g,[[8,170],[11,135],[34,120],[70,120],[91,135],[96,170]],blue);
      g.label(role,109,156,13,true,teal);
    });
  }
  function movie(title,alt,draw,caption,hasVoice=true){
    return figure(202,title+'. '+alt+'. '+caption,g=>{
      g.box(0,0,320,202,pale);band(g,title);
      draw(g);
      g.box(0,164,320,38,navy);
      if(hasVoice)for(const [i,h] of [9,18,26,14,20,10].entries())g.box(12+5*i,183-h/2,3,h,aqua);
      g.label(caption,hasVoice?52:15,189,14,true,white);
    });
  }
  const more=[
    [9,figure(172,'Paksa: Pag-iwas sa dengue. Alisin ang naipong tubig sa paso at lata. Blangko ang pamagat.',g=>{
      g.box(0,0,320,172,mint);
      g.label('Pamagat',13,26,15,true,teal);g.box(88,26,218,1,teal);
      g.label('Paksa: Pag-iwas sa dengue',13,58,19,true,navy);
      poly(g,[[20,96],[69,96],[62,146],[27,146]],brown);
      g.box(15,87,59,11,coral);g.box(20,88,49,4,aqua);
      g.box(79,109,33,37,blue);g.box(79,109,33,5,aqua);
      text(g,['Alisin ang naipong','tubig sa paso at lata.'],125,105,16,23,true);
    })],
    [10,figure(149,'Ulat sa palengke. Nadagdagan ang mga basurahan. Dahil dito, mas kaunting basura ang naiwan sa daanan.',g=>{
      band(g,'Ulat mula sa palengke');
      g.box(0,35,320,114,mint);bin(g,49,65);
      text(g,['Nadagdagan ang mga','basurahan sa palengke. Dahil','dito, mas kaunting basura','ang naiwan sa daanan.'],91,61,15,21);
    })],
    [14,figure(165,'Anunsiyo ng barangay. Libreng bakuna sa takdang araw. Blangko ang pambungad.',g=>{
      g.box(0,0,320,165,mint);band(g,'ANUNSIYO NG BARANGAY',teal);
      g.label('Libreng bakuna',14,72,26,true,navy);
      g.label('Sa takdang araw ng pagbabakuna',15,96,15);
      g.label('Pambungad',15,132,14,true,teal);g.box(104,133,200,1,teal);
    })],
    [20,speaker('Handa si Tina sa mga tanong',['“May tanong ako','tungkol sa ulat mo,','Tina.”'],'Kaklase ni Tina')],
    [21,letter('Dina','kaibigang may sakit',['Pakay: Magpasalamat sa tulong ng','kaibigan kahit may sakit din siya.'])],
    [27,figure(193,'Poster ng pista ng barangay na may halimbawang habing lokal.',g=>{
      g.box(0,0,320,193,paper);flags(g);
      g.label('Pista ng Barangay',30,62,29,true,brown);
      weave(g,79);g.label('Tradisyonal na habing lokal',45,168,17,true,teal);
    })],
    [29,figure(194,'Pagkatapos ng bagyo, malakas ang agos ng ilog. Maraming bata ang naglalaro sa pampang. Blangko ang babala.',g=>{
      g.box(0,0,320,194,paper);band(g,'Sa ilog pagkatapos ng bagyo');
      g.box(0,35,320,73,blue);
      for(let i=0;i<4;i++)for(let j=0;j<3;j++){
        const x=i*80,y=50+21*j;
        line(g,[[x,y],[x+17,y-7],[x+40,y],[x+58,y+6],[x+80,y]],aqua,3);
      }
      text(g,['Malakas ang agos. Maraming bata','ang pumupunta rito para maglaro.'],12,130,15,21);
      g.label('Babala',12,180,15,true,red);g.box(77,180,226,1,red);
    })],
    [30,movie('Bidyo ng guro','Sa screen: Basahin ang kuwento',g=>{
      g.box(10,45,300,109,white);
      g.label('Basahin ang kuwento.',38,108,22,true,navy);
    },'Guro: “Basahin ito nang malakas.”')],
    [39,figure(185,'Pabatid. Libreng tutorial tuwing Sabado, alas nuwebe ng umaga, sa silid-aklatan.',g=>{
      g.box(0,0,320,185,paper);band(g,'PABATID',teal);
      g.box(14,52,78,63,navy);book(g,53,81);
      text(g,['Libreng tutorial','sa silid-aklatan'],104,74,23,27,true,teal);
      g.box(12,131,296,41,gold);
      g.label('Tuwing Sabado',22,158,17,true);g.label('9:00 ng umaga',168,158,17,true);
    })],
    [44,letter('Kaye','maaaring magbigay ng aklat',['Pakay: Humiling ng mga aklat para','sa aming reading corner.'])],
    [48,figure(213,'Lugaw. Mga sangkap: bigas, tubig at asin. Hugasan ang bigas. Pakuluan sa tubig. Haluin hanggang lumambot at timplahan ng asin.',g=>{
      g.box(0,0,320,213,paper);band(g,'Lugaw',brown);
      g.label('Mga sangkap',13,61,15,true,brown);
      g.label('Bigas, tubig at asin',13,83,16);
      dot(g,254,67,32,blue);g.box(219,35,70,28,paper);g.box(216,59,76,6,navy);
      for(const x of [239,254,269])line(g,[[x,55],[x-3,49],[x,42]],brown,2);
      g.box(13,106,294,1,brown);
      text(g,['1. Hugasan ang bigas.','2. Pakuluan ito sa tubig.','3. Haluin hanggang lumambot at','    timplahan ng asin.'],13,131,16,21);
    })],
    [50,speaker('Sa tahimik na silid',['“Nalulungkot ako.','Lumipat na ang','kaibigan ko.”'],'Kasama sa pangkat',true)],
    [51,figure(184,'Paanyaya sa kaarawan ng kaibigan ni Noel. Hindi makadadalo si Noel. Blangko ang tugon.',g=>{
      g.box(0,0,320,184,paper);flags(g);
      text(g,['Noel, punta ka sa','kaarawan ko!'],20,58,24,27,true,red);
      dot(g,268,58,22,teal);line(g,[[268,80],[261,92],[267,104]],teal);
      g.label('Hindi makadadalo si Noel.',18,123,16);
      g.label('Tugon',18,158,15,true);g.box(76,158,222,1,ink);
    })],
    [57,figure(173,'Plano ni Mona para sa icon ng klinika sa komunidad. Dapat madaling makilala ang serbisyong pangkalusugan. Wala pang icon.',g=>{
      g.box(0,0,320,173,mint);band(g,'Plano ni Mona   /   Icon ng klinika',teal);
      g.box(12,54,95,95,white);g.label('?',47,117,40,true,blue);
      text(g,['Klinika ng komunidad'],119,73,16,20,true);
      text(g,['Layunin: Madaling','makilala ang serbisyong','pangkalusugan.'],119,98,15,20);
    })],
    [58,figure(188,'Digital na poster. Tradisyonal na disenyo ng isang pangkat. Nakalagay ang maling bansag na “Palamuti lamang.”',g=>{
      g.box(0,0,320,188,navy);
      text(g,['Tradisyonal na disenyo','ng isang pangkat'],14,28,19,22,true,white);
      g.box(0,65,320,58,teal);
      for(let x=0;x<320;x+=40){
        poly(g,[[x,117],[x+20,71],[x+40,117]],gold);
        poly(g,[[x+10,117],[x+20,94],[x+30,117]],coral);
      }
      g.label('“Palamuti lamang”',43,164,25,true,gold);
    })],
    [59,figure(178,'Libreng pagbasa sa barangay bukas. Kailangang malaman ng mga residente ang oras at lugar. Blangko ang dalawang detalye.',g=>{
      g.box(0,0,320,178,pale);band(g,'Para sa mga residente');
      g.label('Libreng pagbasa',13,69,23,true,navy);g.label('Bukas sa barangay',13,93,17);
      g.box(232,46,80,62,blue);book(g,272,76);
      for(const [i,s] of ['Oras','Lugar'].entries()){g.label(s,14,132+28*i,15,true);g.box(74,133+28*i,232,1,ink)}
    })],
    [60,movie('Bidyo ng pagtatanim','Sa magkakasunod na kuha, humahaba ang iginuhit na ugat',g=>{
      for(let i=0;i<3;i++){
        const x=54+i*106;
        g.box(x-47,43,94,112,white);g.box(x-47,79,94,76,brown);
        line(g,[[x,79],[x,60]],teal,3);
        poly(g,[[x,68],[x-17,65],[x-21,51],[x-6,55]],teal);
        poly(g,[[x,65],[x+16,62],[x+22,48],[x+5,52]],teal);
        line(g,[[x,80],[x+4,92],[x-2,98+i*22]],paper,3);
        for(let j=0;j<i;j++)line(g,[[x+2,92+j*18],[x-12,102+j*18],[x-18,104+j*18]],paper,2);
      }
    },'Magkakasunod na kuha sa bidyo',false)],
    [69,figure(173,'Pabatid. Sa Lunes ang pamamahagi ng libreng aklat sa learning center.',g=>{
      g.box(0,0,320,173,mint);band(g,'PABATID   /   Learning Center',teal);
      g.box(13,50,91,105,navy);book(g,58,100);
      g.label('SA LUNES',118,75,17,true,teal);
      text(g,['Pamamahagi ng','libreng aklat'],118,105,21,25,true,navy);
      g.label('sa learning center',118,153,15);
    })],
    [70,card('BALITA SA SITIO',['Inayos ang sirang kanal sa sitio.','Pagkatapos ng pagsasaayos,','mas mabilis nang umagos ang','tubig-ulan.'])],
    [74,figure(165,'Paalala sa pampublikong parke tungkol sa pagtatapon ng basura. Blangko ang mensahe.',g=>{
      g.box(0,0,320,165,mint);band(g,'Pampublikong parke',teal);bin(g,48,69);
      g.label('PAALALA',94,74,25,true,teal);
      g.label('Pagtatapon ng basura',94,99,17,true);
      for(const y of [124,146])g.box(94,y,210,1,teal);
    })],
    [78,card('Ang paglalakbay ni Lito',['Naligaw si Lito sa daan papunta','sa bukid. Nag-alok ng tulong ang','kaibigan niyang si Ben. Noong una,','nag-alinlangan si Lito. Nang makita','niya ang pamilyar na tulay, natuto','siyang magtiwala kay Ben.'])],
    [79,figure(206,'Pabatid bago ang pagbabakuna. Una, alamin ang iskedyul. Ikalawa, tingnan kung saan gaganapin. Ikatlo, ihanda ang mga kailangang dalhin.',g=>{
      g.box(0,0,320,206,pale);band(g,'Bago ang pagbabakuna',blue);
      [['Alamin ang iskedyul.'],['Tingnan kung saan','gaganapin ang pagbabakuna.'],['Ihanda ang mga kailangang','dalhin sa takdang araw.']].forEach((rows,i)=>{
        const y=63+i*54;dot(g,30,y,16,blue);g.label(String(i+1),25,y+6,17,true,white);
        text(g,rows,58,y+(i?-3:5),16,20);
      });
    })],
    [80,speaker('Sa silid-aralan',['“Basahin muna ang','panuto bago sagutan','ang pagsasanay.”'],'Guro')],
    [81,letter('Alma','kaibigang may sakit',['Hindi nakapasok sa learning center','ang kaibigan ni Alma dahil sa sakit.'])],
    [87,figure(187,'Burador ng poster para sa pagdiriwang ng lokal na sayaw. Walang laman ang bahagi para sa larawan at pangalan ng sayaw.',g=>{
      g.box(0,0,320,187,paper);flags(g);
      g.label('Pagdiriwang ng lokal na sayaw',12,55,20,true,brown);
      g.box(14,72,112,99,white);
      g.label('Larawan',39,126,15,true,blue);
      text(g,['Pangalan ng sayaw'],142,105,16,20,true);
      g.box(142,140,164,1,navy);
    })],
    [89,figure(194,'Palatuntunan sa community learning center. Biyernes, ikaapat ng hapon. Nais ng mga guro na makadalo ang mga magulang.',g=>{
      g.box(0,0,320,194,paper);band(g,'Community Learning Center');
      g.label('Palatuntunan',14,72,28,true,navy);
      g.box(12,89,296,38,gold);g.label('Biyernes',23,114,18,true);
      g.label('4:00 ng hapon',161,114,17,true);
      text(g,['Nais ng mga guro na makadalo','ang mga magulang.'],14,153,16,21);
    })],
    [90,movie('Aralin sa pagtiklop ng papel','Dalawang eksena na may guhit at teksto: 1. Itupi ang papel. 2. Idiin ang tupi. Binibigkas din ang mga hakbang',g=>{
      g.box(17,45,126,74,white);g.box(177,45,126,74,white);
      g.box(51,53,58,58,gold);
      line(g,[[51,111],[109,53]],brown);
      arrow(g.path,[59,62],[88,92],teal);
      poly(g,[[210,111],[268,53],[268,111]],gold);
      line(g,[[210,111],[268,53]],brown,3);
      g.label('1. Itupi ang papel.',17,145,14,true);
      g.label('2. Idiin ang tupi.',181,145,14,true);
    },'Guro: “Itupi ang papel. Idiin ang tupi.”')],
  ];

  return new Map([
    ...more.map(([n,display])=>['LS1F-ELEM-'+String(n).padStart(3,'0'),display]),
    ['LS1F-ELEM-024', form('Enrolment Form', ['Emergency Contact Number'],
      {note:'May numerong ibinigay ang magulang.'})],
    ['LS1F-ELEM-025', figure(150, 'Karatulang may larawan ng bisikleta sa loob ng pulang bilog. May pulang guhit na pahilis sa ibabaw ng larawan.', ({path}) => {
      circle(path, 160, 75, 58, {stroke:red, weight:8});
      circle(path, 132, 90, 13, {stroke:ink, weight:3});
      circle(path, 188, 90, 13, {stroke:ink, weight:3});
      path([[132,90],[148,65],[162,90],[132,90]], {stroke:ink, weight:3});
      path([[162,90],[176,65],[148,65],[143,57]], {stroke:ink, weight:3});
      path([[136,57],[150,57]], {stroke:ink, weight:3});
      path([[188,90],[172,55],[183,55]], {stroke:ink, weight:3});
      path([[119,34],[201,116]], {stroke:red, weight:8});
    })],
    ['LS1F-ELEM-026', map('Mapa ng Learning Center', 'Silid-Aklatan', false)],
    ['LS1F-ELEM-028', figure(164, 'Anunsiyo ng Pulong ng Barangay para sa lahat ng residente. Maliit ang oras na Sabado, 9:00 ng umaga, at ang lugar na Barangay Hall. Malalaking palamuti ang halos pumuno sa natitirang espasyo at natakpan ang bahagi ng detalye.', ({box,label,path}) => {
      box(12, 10, 296, 144, '#fff2d4');
      box(12, 10, 296, 54, '#624176');
      label('Pulong ng Barangay', 24, 37, 22, true, white);
      label('Para sa lahat ng residente', 25, 54, 12, false, white);
      label('Sabado, 9:00 ng umaga', 26, 114, 10, true);
      label('Barangay Hall', 26, 134, 10, true);
      circle(path, 121, 121, 16, {fill:'#e7ad63'});
      circle(path, 189, 104, 35, {fill:'#e5937b'});
      circle(path, 255, 105, 40, {fill:'#af849c'});
      circle(path, 218, 113, 22, {fill:'#e7ad63'});
    })],
    ['LS1F-ELEM-040', figure(141, 'Ulat ng Klase. May 25 mag-aaral na nagtanim ng puno. May 20 punlang nabuhay sa sumunod na linggo.', ({box,label}) => {
      label('Ulat ng Klase', 15, 25, 17, true);
      box(14, 36, 292, 25, blue);
      label('Tala sa Pagtatanim', 24, 53, 13, true, white);
      label('Bilang', 252, 53, 13, true, white);
      box(14, 62, 292, 28, pale);
      box(14, 91, 292, 37, '#f4f8fb');
      label('Mag-aaral na nagtanim ng puno', 24, 80, 12);
      label('25', 262, 80, 13, true);
      label('Punlang nabuhay sa', 24, 106, 12);
      label('sumunod na linggo', 24, 121, 12);
      label('20', 262, 113, 13, true);
    })],
    ['LS1F-ELEM-054', {
      ...figure(238, "Si Liza Cruz ay hihiram ng aklat na Ang Saranggola ni Nena Ramos. Sa pormularyo, ang patlang 1 ay para sa pamagat ng aklat at ang patlang 2 ay para sa pangalan ng humihiram.", ({box,label}) => {
        box(0,0,320,238,pale);
        box(0,0,320,34,'#153456');
        label('Paghiram ng aklat',13,23,16,true,white);
        label('Si Liza Cruz ay hihiram ng aklat na',14,56,16,false,ink);
        label('Ang Saranggola ni Nena Ramos.',14,76,16,false,ink);
        label('1. Pamagat ng aklat',14,106,16,true,ink);
        label('2. Pangalan ng humihiram',14,174,16,true,ink);
        for(const y of [115,183]){
          box(14,y,292,34,'#66859a');
          box(15,y+1,290,32,white);
        }
      }),
      previous:{stimulus:"Sa library request form, kailangang ilagay ang “Pamagat ng Aklat” at “Pangalan ng Humihiram.”",figure:form('Library Request Form', ['Pamagat ng Aklat','Pangalan ng Humihiram'])}
    }],
    ['LS1F-ELEM-055', figure(107, 'Asul na karatulang may palasong paitaas sa tabi ng salitang LABASAN.', ({box,label,path}) => {
      box(14, 13, 292, 81, blue);
      arrow(path, [63,77], [63,29], white);
      label('LABASAN', 112, 64, 30, true, white);
    })],
    ['LS1F-ELEM-056', figure(145, 'Poster na may malaki at makapal na asul na titik na Magtipid sa Tubig. Sa gitna ay may gripo na may tumutulong tubig.', ({box,label,path}) => {
      box(12, 9, 296, 127, pale);
      label('Magtipid sa Tubig', 62, 43, 25, true, blue);
      path([[104,106],[104,82],[179,82],[198,92],[198,99],[182,99],[172,94],[114,94],[114,106]], {fill:blue, closed:true});
      path([[141,82],[141,70],[126,70],[126,63],[164,63],[164,70],[150,70],[150,82]], {fill:blue, closed:true});
      path([[189,103],[194,113],[193,118],[189,122],[184,118],[183,113]], {fill:'#2885ae', closed:true});
    })],
    ['LS1F-ELEM-084', form('Online Order Form', ['Bilang ng Kuwaderno','Address ng Tatanggap'],
      {submit:true})],
    ['LS1F-ELEM-085', figure(166, 'Dilaw na karatulang nakapaskil sa hagdanan. Makikita ang nakatagilid na katawan ng isang taong nadudulas.', ({box,label,path}) => {
      box(97, 10, 126, 121, '#f5c940');
      path([[160,22],[208,112],[112,112]], {stroke:ink, weight:4, closed:true});
      circle(path, 151, 61, 7, {fill:ink});
      path([[155,72],[170,86],[191,89]], {stroke:ink, weight:5});
      path([[170,86],[167,96],[181,100]], {stroke:ink, weight:5});
      path([[159,77],[163,63],[174,58]], {stroke:ink, weight:4});
      path([[158,76],[144,79],[137,70]], {stroke:ink, weight:4});
      path([[134,102],[145,101],[151,104],[159,103]], {stroke:ink, weight:2});
      label('Nakapaskil sa hagdanan', 95, 153, 12);
    })],
    ['LS1F-ELEM-086', map('Mapa ng Paaralan', 'Health Room', true)],
    ['LS1F-ELEM-088', figure(149, 'Infographic na may pamagat na Kalinisan sa Sentro. Nakasulat sa madilim na titik sa madilim na likuran ang mga paalalang Magwalis ng sahig, Punasan ang mesa, at Itapon ang basura sa tamang basurahan.', ({box,label}) => {
      box(12, 10, 296, 129, '#344054');
      label('Kalinisan sa Sentro', 24, 37, 19, true, white);
      ['Magwalis ng sahig','Punasan ang mesa','Itapon sa tamang basurahan'].forEach((step, i) => {
        const y = 47 + 27 * i;
        box(24, y, 272, 23, '#4b5262');
        label(String(i + 1), 32, y + 16, 12, true, '#252935');
        label(step, 55, y + 16, 13, true, '#252935');
      });
    })],
  ]);
})();

// Original Elementary LS1 Filipino classroom samples for Set D.
(function(){
const descriptions={
  "99": "Pabatid. Palitan ng aklat. Linggo, alas-diyes ng umaga. Bulwagan ng barangay. Magdala ng isang aklat.",
  "114": "Hiling ni Lina ang 6 na lapis na ihahatid sa 18 Kalye Ilang. Sa order form, lapis ang produkto, 8 ang bilang at 16 Kalye Ilang ang tirahan.",
  "115": "Karatula. Palaruan. Isang palasong nakaturo sa kaliwa.",
  "116": "Nasa ibabang kaliwa ang simula. Pakanan sa pahina ang unang palaso hanggang sa puno. Mula sa puno, pataas sa pahina ang palaso patungo sa balon. May daan din mula sa simula pataas sa tindahan.",
  "117": "Tatlong disenyo para sa karatulang “Pahiram ng bisikleta”. Sa A ay larawan ng bisikleta, sa B ay larawan ng susi at sa C ay larawan ng orasan. Pare-pareho ang laki ng nakasulat.",
  "118": "Dalawang anyo ng “Pila rito”. Sa A, mapusyaw na abong titik sa puti. Sa B, maitim na titik sa puti. Magkapareho ang laki, ayos at salita.",
  "119": "Tala ng pangkat. Paligsahan sa pagbigkas. Sabado, alas-tres ng hapon sa tanghalan. Pagpapatala hanggang Biyernes sa aklatan.",
  "120": "Kuwadro sa bidyo. Sa larawan ng papel, may putol-putol na linya sa gitna at palasong mula kanan pakaliwa. Nakasulat ang “Hakbang 1. Itapat ang mga gilid.” Sinasabi ng tinig, “Itapat ang dalawang gilid.”"
},ink='#173651',teal='#08685d',mint='#d7f0e7',white='#ffffff',gold='#fac55e',rust='#8c4226'
function add(n,height,title,paint){
globalThis.ls1FilipinoFigures.set('LS1F-ELEM-'+String(n).padStart(3,'0'),{width:320,height,description:descriptions[n],draw(g){
 const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
 const T=(s,x,y,z=15,b=false,c=ink)=>g.label(s,x,y,z,b,c)
 const F=(pts,fill)=>g.path(pts,{fill,closed:true})
 B(0,0,320,height,'#e9f4f9');B(0,0,320,35,ink);T(title,12,23,16,true,white);T('HALIMBAWA',230,22,12,true,gold)
 const R=(y,cols,rows,h=36)=>rows.forEach((row,i)=>row.forEach((v,j)=>{
 B(cols[j],y+i*h,cols[j+1]-cols[j]-2,h-2,i?white:mint)
 v.split('/').forEach((s,l)=>T(s,cols[j]+7,y+i*h+(v.includes('/')?h/2-4+l*18:h/2+5),15,!i,i?ink:teal))
 }))
 const dot=(x,y,r,c)=>F(Array.from({length:24},(_,k)=>[x+r*Math.cos(k*Math.PI/12),y+r*Math.sin(k*Math.PI/12)]),c)
 paint(B,T,F,R,dot,g)
}})
}
add(99,203,'Pabatid',(B,T,F,R)=>{
 B(9,44,302,150);B(9,44,302,43,teal);T('PALITAN NG AKLAT',53,73,21,true,white)
 T('Linggo, alas-diyes ng umaga',34,115,18,true);T('Bulwagan ng barangay',56,142,18,true);T('Magdala ng isang aklat.',72,175,16)
})
add(114,202,'Pagsuri sa order',(B,T,F,R)=>{
 R(45,[8,101,208,314],[['Detalye','Hiling ni Lina','Order form'],['Produkto','Lapis','Lapis'],['Bilang','6','8'],['Tirahan','18 Kalye/Ilang','16 Kalye/Ilang']],37)
})
add(115,137,'Karatula',(B,T,F)=>{
 B(9,44,302,84,teal);F([[21,86],[57,55],[57,77],[106,77],[106,95],[57,95],[57,117]],white);T('PALARUAN',124,96,28,true,white)
})
add(116,209,'Mapa ng liwasan',(B,T,F,R,dot)=>{
 B(9,44,302,156);B(63,80,12,85,'#b8c6cc');B(69,153,181,12,teal);B(244,80,12,85,teal)
 F([[151,142],[175,159],[151,176]],teal);F([[233,123],[250,100],[267,123]],teal)
 for(const [x,y,t] of [[69,68,'Tindahan'],[250,68,'Balon'],[69,159,'Simula'],[250,159,'Puno']]){
 dot(x,y,12,ink);dot(x,y,7,gold);T(t,x-t.length*4, y===68?56:190,15,true)
 }
})
add(117,235,'Mga karatula',(B,T,F,R,dot)=>{
 for(let i=0;i<3;i++){
 let y=44+i*63;B(9,y,302,56);B(9,y,31,56,teal);T('ABC'[i],18,y+34,18,true,white);T('Pahiram ng bisikleta',124,y+34,17,true)
 }
 const ring=(x,y,r)=>{dot(x,y,r,ink);dot(x,y,r-3,white)}
 ring(63,78,12);ring(100,78,12)
 const line=(a,b,x,y)=>{let u=Math.atan2(y-b,x-a),dx=1.6*Math.sin(u),dy=-1.6*Math.cos(u);F([[a+dx,b+dy],[x+dx,y+dy],[x-dx,y-dy],[a-dx,b-dy]],ink)}
 for(let l of [[63,78,74,62],[74,62,82,78],[63,78,82,78],[82,78,94,62],[74,62,94,62],[100,78,91,54],[91,54,100,54],[74,62,71,56],[65,56,77,56]])line(...l)
 ring(67,134,13);B(79,131,30,6,ink);B(104,136,5,9,ink);B(95,136,5,6,ink)
 ring(82,198,20);B(80,184,4,16,ink);B(82,197,11,4,ink)
})
add(118,203,'Dalawang paskil',(B,T)=>{
 for(let i=0;i<2;i++){let y=44+i*79;B(9,y,302,70);B(9,y,40,70,teal);T('AB'[i],22,y+42,19,true,white);T('PILA RITO',92,y+47,34,true,i?ink:'#aaaaaa')}
})
add(119,194,'Tala ng pangkat',(B,T,F,R)=>{
 B(9,44,302,36,teal);T('Paligsahan sa pagbigkas',47,68,18,true,white)
 R(84,[9,141,313],[['Paligsahan','Sabado, alas-tres/ng hapon sa tanghalan'],['Pagpapatala','Hanggang Biyernes/sa aklatan']],51)
})
add(120,226,'Kuwadro sa bidyo',(B,T,F,R,dot)=>{
 B(9,44,302,122,ink);B(15,50,290,84,white);B(95,60,130,64,teal);B(98,63,124,58,mint)
 for(let i=0;i<7;i++)B(159,63+i*8,2,5,ink)
 F([[199,90],[135,90],[135,81],[119,92],[135,103],[135,95],[199,95]],rust)
 T('Hakbang 1. Itapat ang mga gilid.',41,155,15,true,white)
 B(9,174,302,42);T('Tinig',18,200,15,true,teal);T('“Itapat ang dalawang gilid.”',74,200,16)
})
})();