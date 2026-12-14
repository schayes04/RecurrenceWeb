// Filipino copy, written from en-US. Friendly "ka/mo", with the everyday English
// loanwords Filipinos actually use (app, widget, bill). The app isn't localized in
// Filipino yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/fil';

const fil: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: paulit-ulit na gawain sa iPhone, iPad at Mac',
      description: 'Gawaing-bahay, bayarin, gamot ng alaga at maintenance ng bahay. Pinapaalala ng Recurrence ang paulit-ulit na gawain at tinatandaan kung kailan mo ginawa ang mga ito.',
    },
    heroAccentBefore: 'Subaybayan ang bawat ',
    heroAccent: 'paulit-ulit na gawain',
    heroAccentAfter: '',
    intro: 'Gawaing-bahay, bayarin, gamot ng alaga at maintenance ng bahay. Pinapaalala ng Recurrence kapag oras na, at tinatandaan nito ang bawat beses na ginawa mo.',
    useCasesTitle: 'Isang app para sa lahat ng umuulit',
    useCasesIntro: 'Mula sa pagtatapon ng basura hanggang sa taunang pagpapatingin ng alaga sa beterinaryo, may sariling iskedyul at kasaysayan ang bawat gawain.',
    historyKicker: 'Kasaysayan',
    historyTitle: 'Alam mo kung kailan mo huling ginawa',
    historyBody: 'Naka-save ang bawat pagkumpleto kasama ang petsa at opsyonal na tala, kaya makikita mo kung kailan pinalitan ang filter, ano ang reseta ng beterinaryo, o magkano ang huling pagpapaayos. Nalaktawan ang isang linggo? Nakatala rin iyon.',
    bullets: [
      'Umuulit ayon sa kalendaryo, o pagkalipas ng takdang panahon mula sa huling pagkumpleto',
      'Paalala bago ang takdang araw, sa mismong araw at pagkatapos',
      'Mga widget para sa Home Screen at Lock Screen',
      'Ibahagi ang mga gawain sa pamilya sa iCloud at tingnan kung sino ang gumawa ng ano',
      'Sync sa pagitan ng iPhone, iPad at Mac',
    ],
    reviewsTitle: 'Gusto ng marami dahil inaayos nito ang araw-araw',
    reviews: [],
    freeTitle: 'Libre para magsimula',
    freeBody: 'Subaybayan ang hanggang 5 gawain nang libre. Binubuksan ng Recurrence Premium ang walang limitasyon at shared na mga gawain, sa buwanan o taunang subscription o sa isang beses na lifetime na bili.',
    faqTitle: 'Mga tanong',
    faq: [
      { q: 'Paano naiiba ang Recurrence sa karaniwang to-do list?', a: 'Kinakalimutan ng to-do list ang gawain kapag na-check mo na. Iniiskedyul ng Recurrence ang susunod na beses at sine-save ang bawat pagkumpleto kasama ang mga tala, kaya lagi mong alam kung kailan mo huling ginawa ang isang bagay.' },
      { q: 'Puwede ko bang ibahagi ang mga gawain sa pamilya?', a: 'Oo. Ibahagi ang kahit anong gawain sa iCloud, at puwede rin itong i-check ng mga inimbitahan mo. Ipinapakita ng kasaysayan ng bawat gawain kung sino ang gumawa at kailan.' },
      { q: 'Paano kung makaligtaan ko ang isang gawain?', a: 'Lilipat ito sa mga overdue at patuloy kang papaalalahanan. Para sa mga gawaing dapat lang magsimula ulit kapag ginawa mo, piliin ang pag-ulit mula sa huling pagkumpleto para hindi magpatong-patong ang mga linggong nalaktawan.' },
      { q: 'Nasa Filipino ba ang app?', a: 'Hindi pa. Nasa Filipino ang website na ito, pero nasa English muna ang app sa ngayon.' },
    ],
  },

  features: {
    meta: {
      title: 'Mga feature: iskedyul, paalala at kasaysayan | Recurrence',
      description: 'Flexible na pag-ulit, paalala bago at pagkatapos ng takdang araw, buong kasaysayan na may tala, mga widget, pagbabahagi sa iCloud at sync sa iyong mga device.',
    },
    h1: 'Lahat ng kailangan mo para makasabay sa mga bagay na umuulit',
    intro: 'Nakabatay ang Recurrence sa isang ideya: hindi kailanman tuluyang tapos ang paulit-ulit na gawain. Bumabalik ito, at nakakatulong na malaman kung kailan mo ito huling ginawa.',
    sections: [
      {
        title: 'Umulit sa kahit anong iskedyul',
        body: 'Itakda ang pag-ulit sa mga araw sa kalendaryo, gaya ng tuwing Huwebes o tuwing ika-1 ng buwan, o pagkalipas ng takdang panahon mula sa huling pagkumpleto, gaya ng 6 na linggo pagkatapos ng huling gupit.',
        points: ['Araw-araw, lingguhan, buwanan at taunang iskedyul', 'Pag-ulit pagkalipas ng panahon mula sa huling pagkumpleto', 'I-lock ang gawain para hindi ma-check nang maaga'],
        screen: 'add',
      },
      {
        title: 'Buong kasaysayan ng bawat routine',
        body: 'Naka-save ang bawat pagkumpleto kasama ang petsa at opsyonal na tala. Pati ang mga nilaktawan, para tapat ang talaan.',
        points: ['Tala sa bawat pagkumpleto', 'Tapos man o nilaktawan, lahat ay nakatala', 'Makita kung gaano mo talaga kadalas ginagawa'],
        screen: 'history',
      },
      {
        title: 'Mga paalalang akma sa gawain',
        body: 'Makatanggap ng notification ilang araw bago ang takdang araw, sa mismong araw, o pagkatapos. Itakda ang default nang isang beses, o i-adjust ang bawat gawain.',
        points: ['Bago, sa mismong araw at pagkatapos', 'Notification para sa bawat gawain', 'Kumpletuhin ang mga gawain gamit ang Siri Shortcuts'],
        screen: 'home',
      },
      {
        title: 'Ang listahan mo sa isang tingin',
        body: 'Ipinapakita ng mga widget kung ano ang overdue, ano ang para ngayon at ano ang susunod, mismo sa Home Screen o Lock Screen.',
        points: ['Mga widget sa Home Screen at Lock Screen', 'I-filter ang widget sa isang kategorya', 'Mga kategorya, search at filter sa app'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Gawaing-bahay, bayarin, alaga at iba pa | Recurrence',
      description: 'Mga ideya para sa Recurrence: gawaing-bahay, bayarin, gamot ng alaga, maintenance ng bahay at kotse, halaman, pag-aalaga sa sarili at pamilya, may handang listahan.',
    },
    h1: 'Ano ang gusto mong subaybayan?',
    intro: 'Bagay ang Recurrence sa kahit anong umuulit. Narito ang mga pinakasikat na gamit, bawat isa may handang listahan para makapagsimula.',
  },

  useCases: {
    chores: {
      meta: { title: 'App para sa paulit-ulit na gawaing-bahay | Recurrence', description: 'Basura, labada at paglilinis: sinusubaybayan ng Recurrence ang paulit-ulit na gawaing-bahay, pinapaalala kapag oras na, at ipinapakita kung kailan huling ginawa.' },
      name: 'Gawaing-bahay',
      blurb: 'Basura, labada, paglilinis',
      h1: 'Iskedyul ng gawaing-bahay na naaalala kung kailan ginawa',
      intro: 'May mga gawaing may takdang araw, gaya ng pagtatapon ng basura tuwing Huwebes. Ang iba ay ginagawa lang paminsan-minsan, gaya ng paglalaba ng kobre-kama. Kaya ng Recurrence ang dalawa at may kasaysayan pa, kaya walang kailangang manghula.',
      sampleTitle: 'Panimulang listahan ng gawaing-bahay',
      sample: [
        { name: 'Itapon ang basura', schedule: 'Tuwing Huwebes' },
        { name: 'Labhan ang kobre-kama', schedule: '1 linggo matapos gawin' },
        { name: 'Diligan ang mga halaman', schedule: '1 linggo matapos gawin' },
        { name: 'Palitan ang air filter', schedule: '3 buwan matapos gawin' },
      ],
      points: [
        { title: 'Takdang araw o flexible na pagitan', body: 'Lumalabas ang basura tuwing Huwebes. Nilalabhan ang kobre-kama isang linggo matapos ang huling laba, kahit kailan pa iyon.' },
        { title: 'Hatiin ang trabaho', body: 'Ibahagi ang mga gawaing-bahay sa kasama sa bahay at tingnan kung sino ang gumawa ng ano.' },
        { title: 'Walang nagpapatong-patong pagkatapos ng abalang linggo', body: 'Ang mga gawaing umuulit mula sa huling pagkumpleto ay magsisimula lang ulit kapag ginawa mo.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App na paalala para sa bayarin at subscription | Recurrence', description: 'Huwag kalimutan ang upa, credit card o renewal. Pinapaalala ng Recurrence ang bayarin bago ang due date at itinatala ang bawat bayad.' },
      name: 'Bayarin at subscription',
      blurb: 'Upa, credit card, renewal',
      h1: 'Paalala bago ang due date, talaan pagkatapos magbayad',
      intro: 'Itakda ang bawat bayarin sa due date nito at makatanggap ng paalala ilang araw bago. Markahan itong bayad na at magdagdag ng tala, gaya ng halaga o confirmation number, para madali mong mahanap mamaya.',
      sampleTitle: 'Panimulang listahan ng bayarin',
      sample: [
        { name: 'Magbayad ng upa', schedule: 'Buwan-buwan tuwing ika-1' },
        { name: 'Bayaran ang credit card', schedule: 'Buwan-buwan tuwing ika-20' },
        { name: 'Suriin ang mga subscription', schedule: '3 buwan matapos gawin' },
      ],
      points: [
        { title: 'Maagang paalala', body: 'Para sa bawat bayarin, piliin kung gaano kaaga mo gustong malaman.' },
        { title: 'Tala sa bawat bayad', body: 'I-save ang halaga o confirmation number sa bawat pagkumpleto.' },
        { title: 'Mga renewal na madaling makalimutan', body: 'Taunang renewal at quarterly na pagsusuri kasabay ng buwanang bayarin.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Paalala sa gamot at pag-aalaga ng alaga | Recurrence', description: 'Tandaan ang pampurga, gamot sa pulgas, grooming at beterinaryo. Pinapaalala ng Recurrence sa tamang oras at itinatala ang bawat dosis at pagpapatingin.' },
      name: 'Pag-aalaga ng alaga',
      blurb: 'Gamot, grooming, beterinaryo',
      h1: 'Paalala sa pag-aalaga ng alaga na may talaan ng bawat dosis',
      intro: 'Madaling magkahalo ang buwanang gamot, grooming tuwing ilang linggo at taunang check-up. Pinapaalala ng Recurrence ang lahat at itinatala ang bawat isa, kaya masasabi mo sa beterinaryo kung kailan ang huling dosis.',
      sampleTitle: 'Panimulang listahan para sa alaga',
      sample: [
        { name: 'Gamot laban sa heartworm', schedule: 'Buwan-buwan tuwing ika-1' },
        { name: 'Gamot sa pulgas at garapata', schedule: 'Buwan-buwan tuwing ika-15' },
        { name: 'Grooming ng aso', schedule: '6 na linggo matapos gawin' },
        { name: 'Check-up sa beterinaryo', schedule: '1 taon matapos gawin' },
      ],
      points: [
        { title: 'Alam kung kailan ang huling dosis', body: 'Ipinapakita ng kasaysayan ang bawat pagkumpleto, kaya walang dobleng dosis o nakaligtaan.' },
        { title: 'Mga tala mula sa beterinaryo', body: 'Itala ang timbang o iniresetang gamot sa bawat pagpapatingin.' },
        { title: 'Kasama ang buong bahay', body: 'Kung sino ang nagbigay ng gamot, siya ang magche-check, at nakikita ng lahat.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App para sa maintenance ng bahay | Recurrence', description: 'Air at water filter, smoke alarm at pana-panahong gawain: pinapaalala ng Recurrence ang maintenance ng bahay kapag oras na at may buong talaan.' },
      name: 'Maintenance ng bahay',
      blurb: 'Filter, smoke alarm, pana-panahong gawain',
      h1: 'Paalala para sa maintenance na ginagawa mo lang ilang beses sa isang taon',
      intro: 'Napakadalang dumating ng filter, smoke alarm at pana-panahong gawain kaya madali silang makalimutan. Nagbibilang ang Recurrence mula sa huling pagkumpleto at sasabihan ka kapag oras na ulit.',
      sampleTitle: 'Panimulang listahan ng maintenance',
      sample: [
        { name: 'Palitan ang air filter', schedule: '3 buwan matapos gawin' },
        { name: 'Palitan ang water filter', schedule: '6 na buwan matapos gawin' },
        { name: 'I-test ang smoke alarm', schedule: '6 na buwan matapos gawin' },
      ],
      points: [
        { title: 'Bilang mula sa huling pagkumpleto', body: 'Late mo napalitan ang filter? Uusog din ang susunod na paalala.' },
        { title: 'Talaan para sa bahay mo', body: 'Itala ang sukat ng filter o pangalan ng gumawa sa bawat trabaho.' },
        { title: 'Wala sa kalendaryo', body: 'Hindi muna lalabas sa kalendaryo ang madalang na gawain hangga’t hindi pa oras.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App na paalala sa maintenance ng kotse | Recurrence', description: 'Change oil, presyon ng gulong at wiper: pinapaalala ng Recurrence ang maintenance ng kotse kapag oras na at itinatala ang mileage at mga tala.' },
      name: 'Maintenance ng kotse',
      blurb: 'Langis, gulong, wiper',
      h1: 'Paalala sa maintenance ng kotse, may mileage sa mga tala',
      intro: 'Magkakaiba ang iskedyul ng change oil, pagsusuri ng gulong at bagong wiper. Pinagsasama-sama ng Recurrence ang mga ito at naaalala kung ano ang ginawa mo noong nakaraan.',
      sampleTitle: 'Panimulang listahan para sa kotse',
      sample: [
        { name: 'Change oil', schedule: '6 na buwan matapos gawin' },
        { name: 'Suriin ang presyon ng gulong', schedule: '1 buwan matapos gawin' },
        { name: 'Palitan ang wiper', schedule: '1 taon matapos gawin' },
        { name: 'Hugasan ang kotse', schedule: '2 linggo matapos gawin' },
      ],
      points: [
        { title: 'Mileage sa bawat serbisyo', body: 'Idagdag ang odometer bilang tala kapag kinumpleto ang gawain.' },
        { title: 'Lahat ng kotse sa isang listahan', body: 'Gumamit ng hiwalay na kategorya para sa bawat kotse.' },
        { title: 'Maagang paalala', body: 'Malalaman mo bago pa ang takdang serbisyo, hindi pagkatapos.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App na paalala sa pagdidilig ng halaman | Recurrence', description: 'Diligan ang bawat halaman ayon sa sarili nitong iskedyul. Pinapaalala ng Recurrence kapag kailangan na ng tubig at ipinapakita kung sino ang nagdilig.' },
      name: 'Halaman at hardin',
      blurb: 'Pagdidilig, abono, paglipat ng paso',
      h1: 'Paalala sa pagdidilig na nagbibilang mula sa huling dilig',
      intro: 'Hindi sumusunod sa kalendaryo ang mga halaman. Pinapaalala ng Recurrence ang pagdidilig pagkalipas ng takdang panahon mula sa huling dilig, kaya kung late kang nagdilig, uusog din ang susunod.',
      sampleTitle: 'Panimulang listahan ng halaman',
      sample: [
        { name: 'Diligan ang mga halaman', schedule: '1 linggo matapos gawin' },
      ],
      points: [
        { title: 'Mula sa huling dilig', body: 'Binibilang ang susunod na paalala ng bawat halaman mula nang talagang diligan mo ito.' },
        { title: 'Tingnan kung sino ang nagdilig', body: 'Kapag shared ang gawain, ipinapakita ng kasaysayan kung sino at kailan nagdilig.' },
        { title: 'Tala sa bawat halaman', body: 'Itala ang pag-aabono o paglipat ng paso kasabay ng pagdidilig.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Paalala sa gupit, dentista at iba pa | Recurrence', description: 'Tandaan ang gupit, dentista, bagong sipilyo at bitamina. Pinapaalala ng Recurrence sa tamang oras at alam kung kailan ka huling pumunta.' },
      name: 'Pag-aalaga sa sarili',
      blurb: 'Gupit, dentista, bitamina',
      h1: 'Paalala sa pag-aalaga sa sarili para sa mga appointment na madaling ipagpaliban',
      intro: 'Gupit tuwing anim na linggo, dentista dalawang beses isang taon at bagong sipilyo tuwing tatlong buwan. Tinatandaan ng Recurrence ang mga petsa para sa iyo.',
      sampleTitle: 'Panimulang listahan para sa sarili',
      sample: [
        { name: 'Magpagupit', schedule: '6 na linggo matapos gawin' },
        { name: 'Palitan ang sipilyo', schedule: '3 buwan matapos gawin' },
        { name: 'Check-up sa dentista', schedule: '6 na buwan matapos gawin' },
        { name: 'Uminom ng bitamina', schedule: 'Araw-araw' },
      ],
      points: [
        { title: 'Alam kung kailan ka pumunta', body: 'Sinasagot ng kasaysayan ang “kailan ako huling nagpa-check-up?” sa isang segundo.' },
        { title: 'Araw-araw o dalawang beses isang taon', body: 'Araw-araw na gawi at madalang na appointment sa iisang listahan.' },
        { title: 'Pribado bilang default', body: 'Nananatili ang mga gawain mo sa iyong iCloud account hangga’t hindi mo ibinabahagi.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Shared na gawain at gawaing-bahay ng pamilya | Recurrence', description: 'Ibahagi ang paulit-ulit na gawain sa pamilya sa iCloud. Kahit sino ay puwedeng mag-check, at ipinapakita ng kasaysayan kung sino ang gumawa at kailan.' },
      name: 'Shared na gawain ng pamilya',
      blurb: 'Sino ang gumawa at kailan',
      h1: 'Shared na paulit-ulit na gawain para sa buong bahay',
      intro: 'Ibahagi ang mga gawain sa iCloud at kahit sinong inimbitahan mo ay puwedeng kumpletuhin ang mga ito. Ipinapakita ng kasaysayan kung sino ang nag-asikaso ng ano, kaya wala nang “napakain mo na ba ang aso?”.',
      sampleTitle: 'Shared na listahan ng bahay',
      sample: [
        { name: 'Itapon ang basura', schedule: 'Tuwing Huwebes' },
        { name: 'Diligan ang mga halaman', schedule: '1 linggo matapos gawin' },
        { name: 'Gamot laban sa heartworm', schedule: 'Buwan-buwan tuwing ika-1' },
      ],
      points: [
        { title: 'Shared sa iCloud', body: 'Imbitahan ang pamilya sa kahit anong gawain gamit ang iCloud sharing. Recurrence at iCloud account lang ang kailangan nila.' },
        { title: 'Tingnan kung sino ang gumawa', body: 'Makikita sa bawat pagkumpleto ng shared na gawain kung sino ang nag-check.' },
        { title: 'Paalala para sa lahat', body: 'Bawat isa ay nagtatakda ng paalalang bagay sa kanila.' },
      ],
      screen: 'history',
      related: ['chores', 'pets', 'plants'],
    },
  },

  // Comparison pages are English drafts until phase 4.
  compareHub: enUS.compareHub,
  compare: enUS.compare,

  support: {
    meta: {
      title: 'Suporta at tulong | Recurrence',
      description: 'Tulong sa Recurrence: sync, pagbabahagi, paalala, widget at Premium. Mga sagot sa karaniwang tanong at kung paano kami makokontak.',
    },
    h1: 'Paano ka namin matutulungan?',
    intro: 'Mga sagot sa pinakakaraniwang tanong tungkol sa Recurrence. Nasa English ang app, kaya English ang pangalan ng mga button dito.',
    contact: { q: 'May iba ka pang tanong?', a: 'Mag-email sa amin sa support@shayesapps.com.' },
    faqTitle: 'Mga karaniwang tanong',
    faq: [
      { q: 'Hindi nagsi-sync ang mga gawain sa mga device ko.', a: 'Nagsi-sync ang Recurrence sa iCloud. Sa bawat device, tiyaking naka-sign in ka sa iCloud gamit ang parehong Apple Account, online ka, at hindi puno ang iCloud storage. Tingnan din sa Settings app, sa pangalan mo > iCloud, na pinapayagang gumamit ng iCloud ang Recurrence. Sa Recurrence, ipinapakita ng Settings > iCloud ang status ng sync. Kung hindi pa rin nagsi-sync, i-tap ang Share Sync Report doon at ipadala sa amin ang report.' },
      { q: 'Paano ko ibabahagi ang gawain sa iba?', a: 'Pindutin nang matagal ang gawain sa listahan at piliin ang Share, o i-tap ang share button sa itaas ng gawain. Piliin kung sino ang iimbitahan at kung puwede silang mag-edit o tumingin lang. Kailangan ng mga inimbitahan ang Recurrence at iCloud account. Ihinto ang pagbabahagi sa parehong menu, na Sharing na ang pangalan. Kapag binura ang shared na gawain, mabubura ito para sa lahat.' },
      { q: 'Hindi ako nakakatanggap ng paalala.', a: 'Una, sa Settings app sa Notifications, tiyaking pinapayagang magpadala ng notification ang Recurrence at walang Focus na nagpapatahimik dito. Sa Recurrence, ipinapakita ng Settings > Notifications kung naka-on ang pahintulot. May sariling paalala ang bawat gawain kapag ine-edit, sa bahaging Notifications: bago, sa mismong araw o pagkatapos ng takdang araw. Itinatakda ng Settings > Defaults > Notifications ang mga paalalang kasama ng bagong gawain. Nililimitahan ng iOS kung ilang paalala ang puwedeng iiskedyul nang maaga ng isang app, kaya buksan paminsan-minsan ang Recurrence para tuloy-tuloy ang mga paalala.' },
      { q: 'Paano ibalik ang nabili kong Premium?', a: 'Sa Recurrence, pumunta sa Settings, i-tap ang Explore sa banner ng Recurrence Premium, saka i-tap ang Restore sa ibaba ng screen. Tiyaking naka-sign in ka gamit ang Apple Account na ginamit mo sa pagbili ng Premium.' },
      { q: 'Puwede ko bang subukan muna ang Premium?', a: 'Oo. May libreng trial ang Recurrence Premium, na makikita mo sa App Store bago mag-subscribe.' },
      { q: 'Gumagana ba ang Premium sa lahat ng device ko?', a: 'Oo. Isang bili lang para mabuksan ang Premium sa iPhone, iPad at Mac, at puwede mo itong ibahagi sa pamilya sa Family Sharing.' },
      { q: 'Paano ko kakanselahin ang subscription ko?', a: 'Pinamamahalaan ang subscription sa settings ng iyong Apple Account, at puwede mo itong kanselahin anumang oras, hanggang 24 oras bago ang susunod na renewal.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Listahan ng Recurrence sa iPhone na may overdue, ngayon at paparating na gawain',
    history: 'Kasaysayan ng pagkumpleto ng isang gawain, may petsa at tala',
    widgets: 'Mga widget ng Recurrence sa Home Screen ng iPhone',
    add: 'Pag-edit ng gawaing umuulit 4 na linggo matapos ang huling pagkumpleto',
  },

  labels: {
    sampleList: 'Halimbawang listahan',
    whatYouGet: 'Bakit ito gumagana',
    relatedUseCases: 'Iba pang ideya',
    allUseCases: 'Lahat ng ideya',
    comparedOn: 'Pinaghambing ayon sa',
    feature: 'Feature',
    whenOtherTitle: 'Kailan maaaring mas bagay sa iyo ang ibang app',
    verdictTitle: 'Sa madaling salita',
    lastChecked: 'Huling sinuri',
    lastUpdated: 'Huling na-update',
    faqTitle: 'Mga tanong',
    readMore: 'Magbasa pa',
    fiveStars: '5 sa 5 bituin',
  },
};

export default fil;
