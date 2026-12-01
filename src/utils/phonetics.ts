export interface PhoneticInfo {
  ipa: string;
  vi: string;
}

const PHONETIC_DICT: Record<string, PhoneticInfo> = {
  // Unit 1: My friends
  'viet nam': { ipa: '/ˌvjɛtˈnɑːm/', vi: 'việt nam' },
  america: { ipa: '/əˈmer.ɪ.kə/', vi: 'ơ-me-ri-cơ' },
  australia: { ipa: '/ɒˈstreɪ.li.ə/', vi: 'ó-strây-li-ơ' },
  britain: { ipa: '/ˈbrɪt.ən/', vi: 'bri-tần' },
  japan: { ipa: '/dʒəˈpæn/', vi: 'giơ-pen' },
  malaysia: { ipa: '/məˈleɪ.ʒə/', vi: 'mơ-lây-giơ' },
  singapore: { ipa: '/ˌsɪŋ.əˈpɔːr/', vi: 'sing-gơ-po' },
  thailand: { ipa: '/ˈtaɪ.lænd/', vi: 'thai-len' },
  friendly: { ipa: '/ˈfrend.li/', vi: 'phren-li' },
  helpful: { ipa: '/ˈhelp.fəl/', vi: 'heo-phồ' },
  clever: { ipa: '/ˈklev.ər/', vi: 'cle-vơ' },
  kind: { ipa: '/kaɪnd/', vi: 'cai-đờ' },
  active: { ipa: '/ˈæk.tɪv/', vi: 'ác-típ' },

  // Unit 2: Time & Daily routines
  'get up': { ipa: '/ɡet ʌp/', vi: 'ghét ắp' },
  'wash my face': { ipa: '/wɒʃ maɪ feɪs/', vi: 'oắt mai phây-s' },
  'brush my teeth': { ipa: '/brʌʃ maɪ tiːθ/', vi: 'brắt-s mai tít' },
  'have breakfast': { ipa: '/hæv ˈbrek.fəst/', vi: 'hép brék-phớt' },
  'go to school': { ipa: '/ɡəʊ tə skuːl/', vi: 'gâu tu scul' },
  'have lunch': { ipa: '/hæv lʌntʃ/', vi: 'hép lăn-ch' },
  'do homework': { ipa: '/duː ˈhəʊm.wɜːk/', vi: 'đu hôm-uốc' },
  'have dinner': { ipa: '/hæv ˈdɪn.ər/', vi: 'hép đi-nơ' },
  'go to bed': { ipa: '/ɡəʊ tə bed/', vi: 'gâu tu bét' },

  // Unit 3–5: Week, Birthday, Things we can do
  monday: { ipa: '/ˈmʌn.deɪ/', vi: 'măn-đây' },
  tuesday: { ipa: '/ˈtjuːz.deɪ/', vi: 'tiu-zđây' },
  wednesday: { ipa: '/ˈwenz.deɪ/', vi: 'oen-zđây' },
  thursday: { ipa: '/ˈθɜːz.deɪ/', vi: 'thơ-zđây' },
  friday: { ipa: '/ˈfraɪ.deɪ/', vi: 'phrai-đây' },
  saturday: { ipa: '/ˈsæt.ə.deɪ/', vi: 'sa-tơ-đây' },
  sunday: { ipa: '/ˈsʌn.deɪ/', vi: 'săn-đây' },
  january: { ipa: '/ˈdʒæn.ju.ər.i/', vi: 'gen-niu-ơ-ri' },
  february: { ipa: '/ˈfeb.ru.ər.i/', vi: 'phep-ru-ơ-ri' },
  march: { ipa: '/mɑːtʃ/', vi: 'mát-ch' },
  april: { ipa: '/ˈeɪ.prəl/', vi: 'ây-prồ' },
  birthday: { ipa: '/ˈbɜːθ.deɪ/', vi: 'bớt-đây' },
  chips: { ipa: '/tʃɪps/', vi: 'chíp-s' },
  grapes: { ipa: '/ɡreɪps/', vi: 'grây-p-s' },
  jam: { ipa: '/dʒæm/', vi: 'gem' },
  lemonade: { ipa: '/ˌlem.əˈneɪd/', vi: 'le-mơ-nây-đ' },
  'ride a bike': { ipa: '/raɪd ə baɪk/', vi: 'rai ơ bai-k' },
  'ride a horse': { ipa: '/raɪd ə hɔːs/', vi: 'rai ơ hó-s' },
  'play the piano': { ipa: '/pleɪ ðə piˈæn.əʊ/', vi: 'plây dơ pi-a-nâu' },
  'play the guitar': { ipa: '/pleɪ ðə ɡɪˈtɑːr/', vi: 'plây dơ ghi-ta' },
  swim: { ipa: '/swɪm/', vi: 'suym' },
  cook: { ipa: '/kʊk/', vi: 'cúc' },
  rollerblade: { ipa: '/ˈrəʊ.lə.bleɪd/', vi: 'râu-lơ-blây-đ' },

  // Unit 6: School facilities
  mountains: { ipa: '/ˈmaʊn.tɪnz/', vi: 'mao-từnz' },
  village: { ipa: '/ˈvɪl.ɪdʒ/', vi: 'vi-lịch' },
  city: { ipa: '/ˈsɪt.i/', vi: 'si-ti' },
  town: { ipa: '/taʊn/', vi: 'taon' },
  'computer room': { ipa: '/kəmˈpjuː.tər ruːm/', vi: 'cơm-piu-tơ rum' },
  library: { ipa: '/ˈlaɪ.brər.i/', vi: 'lai-brơ-ri' },
  playground: { ipa: '/ˈpleɪ.ɡraʊnd/', vi: 'plây-grao' },
  garden: { ipa: '/ˈɡɑː.dən/', vi: 'ga-đần' },
  building: { ipa: '/ˈbɪl.dɪŋ/', vi: 'biu-đing' },
  classroom: { ipa: '/ˈklɑːs.ruːm/', vi: 'clát-rum' },
  'music room': { ipa: '/ˈmjuː.zɪk ruːm/', vi: 'miu-díc rum' },
  'art room': { ipa: '/ɑːt ruːm/', vi: 'át rum' },

  // Unit 7–8: Timetables & Subjects
  timetable: { ipa: '/ˈtaɪmˌteɪ.bəl/', vi: 'tham-tây-bồ' },
  subject: { ipa: '/ˈsʌb.dʒekt/', vi: 'sắp-giếch' },
  vietnamese: { ipa: '/ˌvjet.nəˈmiːz/', vi: 'việt-nơ-mi-z' },
  english: { ipa: '/ˈɪŋ.ɡlɪʃ/', vi: 'ing-lịt-s' },
  'history and geography': { ipa: '/ˈhɪs.tər.i ænd dʒiˈɒɡ.rə.fi/', vi: 'hít-tơ-ri en gi-ó-grơ-phi' },
  maths: { ipa: '/mæθs/', vi: 'mát-s' },
  science: { ipa: '/ˈsaɪ.əns/', vi: 'sai-ần-s' },
  it: { ipa: '/ˌaɪˈtiː/', vi: 'ai-ti' },
  music: { ipa: '/ˈmjuː.zɪk/', vi: 'miu-díc' },
  art: { ipa: '/ɑːt/', vi: 'át' },
  pe: { ipa: '/ˌpiːˈiː/', vi: 'pi-i' },
  ethics: { ipa: '/ˈeθ.ɪks/', vi: 'e-thíc-s' },
  'favourite subject': { ipa: '/ˈfeɪ.vər.ɪt ˈsʌb.dʒekt/', vi: 'phây-vơ-rịt sắp-giếch' },
  why: { ipa: '/waɪ/', vi: 'oai' },
  because: { ipa: '/bɪˈkɒz/', vi: 'bi-co-z' },
  painter: { ipa: '/ˈpeɪn.tər/', vi: 'pên-tơ' },
  'english teacher': { ipa: '/ˈɪŋ.ɡlɪʃ ˈtiː.tʃər/', vi: 'ing-lịt-s ti-chơ' },
  'maths teacher': { ipa: '/mæθs ˈtiː.tʃər/', vi: 'mát-s ti-chơ' },
  'it teacher': { ipa: '/ˌaɪˈtiː ˈtiː.tʃər/', vi: 'ai-ti ti-chơ' },
  singer: { ipa: '/ˈsɪŋ.ər/', vi: 'sing-gơ' },
  scientist: { ipa: '/ˈsaɪ.ən.tɪst/', vi: 'sai-ần-tít' },
  'draw pictures': { ipa: '/drɔː ˈpɪk.tʃərz/', vi: 'đro píc-chơz' },
  'solve maths problems': { ipa: '/sɒlv mæθs ˈprɒb.ləmz/', vi: 'xôn mát-s próp-lầmz' },
  'read english stories': { ipa: '/riːd ˈɪŋ.ɡlɪʃ ˈstɔː.riz/', vi: 'ri-đ ing-lịt-s xto-riz' },

  // Unit 9–10+: Sports & Holidays
  'sports day': { ipa: '/spɔːts deɪ/', vi: 'xpót-s đây' },
  'tug of war': { ipa: '/tʌɡ əv wɔːr/', vi: 'tắc ợp uo' },
  'run a race': { ipa: '/rʌn ə reɪs/', vi: 'răn ơ rây-s' },
  'win the match': { ipa: '/wɪn ðə mætʃ/', vi: 'uin dơ mát-ch' },
  badminton: { ipa: '/ˈbæd.mɪn.tən/', vi: 'bét-min-tần' },
  basketball: { ipa: '/ˈbɑːs.kɪt.bɔːl/', vi: 'bát-kịt-bôn' },
  football: { ipa: '/ˈfʊt.bɔːl/', vi: 'phút-bôn' },
  september: { ipa: '/sepˈtem.bər/', vi: 'xép-tem-bơ' },
  october: { ipa: '/ɒkˈtəʊ.bər/', vi: 'óc-tâu-bơ' },
  november: { ipa: '/nəʊˈvem.bər/', vi: 'nâu-vem-bơ' },
  december: { ipa: '/dɪˈsem.bər/', vi: 'đi-xem-bơ' },
  campsite: { ipa: '/ˈkæmp.saɪt/', vi: 'kem-xai' },
  zoo: { ipa: '/zuː/', vi: 'du' },
  countryside: { ipa: '/ˈkʌn.tri.saɪd/', vi: 'căn-tri-xai' },
  beach: { ipa: '/biːtʃ/', vi: 'bi-ch' },
  yesterday: { ipa: '/ˈjes.tə.deɪ/', vi: 'dét-tơ-đây' },
  'last weekend': { ipa: '/lɑːst ˌwiːkˈend/', vi: 'lát uých-ken' },
  'last summer': { ipa: '/lɑːst ˈsʌm.ər/', vi: 'lát xăm-mơ' },
  bangkok: { ipa: '/ˌbæŋˈkɒk/', vi: 'băng-cốc' },
  london: { ipa: '/ˈlʌn.dən/', vi: 'lăn-đần' },
  sydney: { ipa: '/ˈsɪd.ni/', vi: 'xít-ni' },
  tokyo: { ipa: '/ˈtəʊ.ki.əʊ/', vi: 'tâu-ki-âu' }
};

function approximateVietWord(word: string): string {
  let s = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!s) return word;
  const rules: [RegExp, string][] = [
    [/tion$/, 'sần'],
    [/sion$/, 'giần'],
    [/ough/, 'âu'],
    [/igh/, 'ai'],
    [/oo/, 'u'],
    [/ee/, 'i'],
    [/ea/, 'i'],
    [/ai/, 'ây'],
    [/ay/, 'ây'],
    [/oa/, 'âu'],
    [/ow/, 'ao'],
    [/ou/, 'ao'],
    [/ch/, 'ch'],
    [/sh/, 's'],
    [/th/, 'th'],
    [/ph/, 'ph'],
    [/qu/, 'qu'],
    [/j/, 'gi'],
    [/y$/, 'i'],
    [/c([eiy])/, 'x$1'],
    [/c/, 'c']
  ];
  for (const [rx, rep] of rules) {
    s = s.replace(rx, rep);
  }
  return s;
}

export function getPhoneticForItem(primaryLabel: string, subject = 'english'): PhoneticInfo | null {
  if (subject.toLowerCase() !== 'english') return null;
  const raw = String(primaryLabel || '').trim();
  if (!raw) return null;

  const key = raw.toLowerCase().replace(/\s+/g, ' ');
  if (PHONETIC_DICT[key]) {
    return PHONETIC_DICT[key];
  }

  // Try matching multi-word phrases from components
  const words = key.split(' ').filter(Boolean);
  const parts = words.map((w) => PHONETIC_DICT[w]?.vi || approximateVietWord(w));
  return {
    ipa: `/${key}/`,
    vi: parts.join(' ')
  };
}
