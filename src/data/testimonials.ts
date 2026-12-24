export type TestimonialAudience = 'is-ortagi' | 'aday';

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  audience: TestimonialAudience;
  featured?: boolean;
  paragraphs: string[];
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'muge-tolunay',
    name: 'Müge Tolunay',
    company: 'Polin',
    role: 'İK Müdürü',
    audience: 'is-ortagi',
    featured: true,
    paragraphs: [
      'Türkiye’nin ihracat şampiyonlarından olan ve en hızlı büyüyen 100 şirketinden biri seçilen Polin Su Parkları olarak, çalışan kadromuz da her yıl ciddi oranlarda büyümekte.',
      'Büyüyen yapımıza, Satış, Pazarlama, Mühendislik, IT ve Üst Düzey Yönetici gibi pek çok kilit pozisyona aday yerleştirmede, Origo Danışmanlık önemli bir stratejik iş ortağımız oldu. Origo Danışmanlık, firmamızı çok iyi analiz ederek, kendi İnsan Kaynakları takımımızdan biri gibi bizi anlıyor; bu sayede firma kültürüne ve pozisyon yetkinliklerine uygun adayları kısa zamanda bizlerle buluşturuyor. Sonuç odaklı ve hızlı çalışan Origo kadrosu sayesinde hem aday yerleştirme hızımız, hem doğru aday yerleştirme performansımız oldukça arttı. İşe alım ekibimizin önemli bir parçası olarak gördüğümüz Origo Danışmanlık ile uzun yıllar çalışabilmeyi hedefliyoruz.',
    ],
  },
  {
    id: 'seyda-demirci',
    name: 'Şeyda Demirci',
    company: 'Garanti Teknoloji',
    role: 'İK Müdürü',
    audience: 'is-ortagi',
    featured: true,
    paragraphs: [
      'Origo Danışmanlık ile birlikte çalışmaya başladığımız ilk günden bu yana sektörde deneyim ve önemli yetkinlikler gerektiren işe alım projelerini başarılı bir şekilde tamamlayarak değerli çalışanları aramıza kattık. Birlikte çalışırken uyumlu, sonuç odaklı ve ilişki yönetimi konusunda başarılı danışmanların desteğini hissetmek bizim gibi yüksek büyüme hedeflerine koşan insan kaynakları profesyonelleri için oldukça önemli.',
      'Origo’nun işbirliğine açık, yönlendirmede yetenekli ve hızla destek veren danışmanlarının, desteğe ihtiyaç duyduğumuz projelerde Origo’ya güvenle yönelmemizdeki etkisi oldukça büyük. İşe alım projelerinde danışmanlık firmalarından destek alırken oldukça seçici ilerleyen bir şirket olarak, Origo Danışmanlık ile sürdürdüğümüz bu verimli işbirliğinden oldukça keyif duyduğumuzu söyleyebilirim.',
    ],
  },
  {
    id: 'sinem-sur',
    name: 'Sinem Sur',
    company: 'Brightstar',
    role: 'İK Müdürü, Türkiye & Orta Doğu & Afrika',
    audience: 'is-ortagi',
    featured: true,
    paragraphs: [
      'Origo ile, Türkiye’de yeni başlatılacak bir hizmet ve bu alandaki projelerde çalışacak, çok farklı deneyimleri bir arada bulunduran bir profili bulmak için çalıştık. Origo, öncelikle profili ve beklentiyi netleştirdi. Sürece hem sektör, hem fonksiyon olarak çok kapsamlı bir arama ile başladı. Doğru sorular sordu, organizasyonumuzu adaylara, adayları bize çok doğru anlattı. Detaylı raporlamalar yaptı; karşılıklı geribildirimlerle etkin iletişim sağladı.',
      'Bu pozisyonda çok başarılı sonuç aldık. Daha standart pozisyonlarda ise, çok hızlı ve profile çok uygun adaylarla şirketimize değer kattı. Bilgi ve uzmanlığı, organize ve verimli çalışma ile birleştiren bir ekip. Şirketinize katacağınız yetenekler için bu ekiple işbirliği yapmanızı kesinlikle öneririm.',
    ],
  },
  {
    id: 'cagatay-topcu',
    name: 'Çağatay Topçu',
    company: 'JCI',
    role: 'İstanbul Teknoloji Merkezi Yöneticisi',
    audience: 'is-ortagi',
    paragraphs: [
      'Mart 2009 yılında Johnson Controls International, Avrupa’da kullanılan yazılımların geliştirmelerini yapmak, projeleri yönetmek ve gereken destekleri vermek için İstanbul Teknoloji Merkezi’ni kurmaya karar verdi. Origo ekibi 9 aydan kısa sürede yazılımcı, iş analisti, koordinatör ve proje yöneticisi rollerinde birçok kişinin istihdamında bize destek oldu ve olmaya devam ediyor.',
      'Origo beklentilerimizi iyi şekilde anladıktan sonra hızla istediğimiz profildeki adaylara ulaştı. Başarılı bir işe alım sürecinden sonra alınan elemanlar kısa sürede kilit sorumluluklar yüklendiler. Origo danışmanlarının adayların yetkinlikleri ve organizasyona uyumları konusunda göstermiş oldukları hassasiyet sonucunda yapıcı ve uyumlu bir takım çalışması ortamı kurabildik. Origo’ya yardımları ve profesyonellikleri için teşekkür ederim. İleride yeni işe alım projelerinde de bize çok yardımcı olacaklarına inanıyorum.',
    ],
  },
  {
    id: 'esra-turk-cekic',
    name: 'Esra Türk Çekiç',
    company: 'Atlasjet',
    role: 'İK Müdürü',
    audience: 'is-ortagi',
    paragraphs: [
      'Atlasjet olarak seçme ve yerleştirme sürecimiz kapsamında farklı pozisyon ihtiyaçlarıyla ilgili olarak farklı danışman firmalardan destek almaktayız. Bu firmalardan biri Origo Danışmanlık. Konularında yetkin danışmanları, beklentiyi doğru anlama, doğru adaya kısa sürede ulaşma, detaylı referans kontrol çalışması ve adayın iş başı sürecine kadar takip edilen tüm işlemler konusunda son derece kaliteli bir hizmet sunuyorlar. İş birliğimizin devam edebilmesini diliyorum.',
    ],
  },
  {
    id: 'tayfun-baydar',
    name: 'Tayfun Baydar',
    company: 'Karbosan',
    role: 'IT Manager',
    audience: 'aday',
    paragraphs: [
      'Çeşitli sektörlerde 20 yılı aşkın deneyim elde etmiş bir IT profesyoneliyim. Geçmiş iş tecrübelerim ile uyumlu olan yeni bir iş fırsatı sayesinde Origo Danışmanlık ile tanıştık. İş değişikliği düşünmediğim ve memnuniyetle çalıştığım bir dönemde olmama rağmen, kariyerim için beni daha fazla mutlu edeceğine inandığım teklifi olumlu değerlendirdim ve 1 yıldır yeni şirketimdeki yeni görevime devam ediyorum. Kariyer yolumda bana önemli bir gelişim sağlayacağını düşündüğüm bu değişiklik için beni motive eden ve cesaretlendiren, görüşmeler süresince her zaman ulaşılabilir olan, profesyonel ve samimi yaklaşımları sayesinde çok konforlu bir deneyim yaşamamı sağlayan Origo danışmanlarına teşekkür ediyorum.',
    ],
  },
  {
    id: 'ekin-danaci',
    name: 'Ekin Danacı',
    company: 'Eczacıbaşı',
    role: 'Revenue Growth Specialist',
    audience: 'aday',
    paragraphs: [
      'Origo İnsan Kaynakları ile kariyerimde değişiklik istediğim bir dönemde LinkedIn üzerinden bana ulaşmalarıyla tanıştım.',
      'İlk günden itibaren proaktif, çevik, samimi ve profesyonel yaklaşımlarıyla bana kendimi oldukça güvende hissettirdiler. Uzman yönlendirmeleriyle kariyerimde bir sonraki adımı tanımlamam ve potansiyelimi gerçekleştirmemdeki destekleri çok değerli. Tüm Origo ekibine uçtan uca süreç takipleri ve pozitif tutumları için çok teşekkür ederim.',
    ],
  },
  {
    id: 'guzide-asli-koylu',
    name: 'Güzide Aslı Köylü',
    company: 'Kordsa Global',
    role: 'Finans Uzmanı',
    audience: 'aday',
    paragraphs: [
      'Origo İnsan Kaynakları, isminin “başlangıç” anlamına uygun şekilde, benim de yepyeni bir başlangıç yapmamı sağladı. İlk günden itibaren gösterdikleri yakınlık ve sıcaklık, daha sonrasında titizlikle yürüttükleri takip ve firmayla adayı en iyi şekilde bir araya getirmeleri insan kaynakları alanında önemli başarılara imza atacaklarını gösteriyor. Adayın sorularına en açık şekilde yanıt vermeleri aynı zamanda adayların da yanında olduklarını gösteriyor ve güvenilirliklerini artırıyor. Yeni ve anlamlı başlangıçlar yapmak istiyorsanız mutlaka Origo’da özgeçmişiniz bulunmalı.',
    ],
  },
  {
    id: 'ali-kemal-duzova',
    name: 'Ali Kemal Düzova',
    company: 'Doğuş Otomotiv',
    role: 'Yetkili Satıcılar İnsan Kaynakları Geliştirme Yetkilisi',
    audience: 'aday',
    paragraphs: [
      'İnsan Kaynakları kariyerim için değişiklik kararı verdiğim, iş yoğunluğum nedeniyle “yeni işimden” beklentilerimi henüz tanımlayamadığım ve dolayısıyla çok da aktif bir iş arayışı sürecinde olmadığım bir dönemde Origo Danışmanlık bana ulaştı ve ihtiyacım olan desteği sağladı.',
      'Bir iş arayışında olup olmadığımı sorguladıktan sonra ne tip bir görev arayışım olduğunu analiz etti ve aracı olduğu firmaya beni yönlendirdi. Bu noktada iş yoğunluğum sebebiyle ihtiyacım olan esneklikleri gösteren Origo Danışmanları, şu an çalıştığım firma yetkilileri ile görüşmemi sağladı. Origo Danışmanlık ile yaptığım ön görüşmenin başarısının sonucunda süreç kısa bir süre içerisinde her iki taraf için de olumlu olarak sonuçlandı. Benim için önemli bir kariyer adımı olan bu süreçte verdikleri destek için Origo Danışmanlık’a ve danışmanlarına tekrar teşekkürlerimi iletir, başarılarının devamını dilerim.',
    ],
  },
  {
    id: 'sevil-ozdemir',
    name: 'Sevil Özdemir',
    company: 'JCI',
    role: 'Proje Müdürü',
    audience: 'aday',
    paragraphs: [
      'Origo İnsan Kaynakları, benim de kariyer hayatımda yeni bir başlangıç yapmamı sağladı. Görüşmeler ve işe alım sürecinde gösterdikleri profesyonellik, önem ve samimiyet zamanında geri bildirimlerle birleştiğinde bir insan kaynakları danışmanlık firmasının nasıl çalışması gerektiğine en güzel örneği oluşturuyor.',
      'Sizlere de kaliteli bir insan kaynakları danışmanlık hizmeti için Origo’yu öneriyorum.',
    ],
  },
  {
    id: 'ozge-aydin',
    name: 'Özge Aydın',
    company: 'Garanti Teknoloji',
    role: 'Proje Müdürü',
    audience: 'aday',
    paragraphs: [
      'Origo Danışmanlık’la ilk LinkedIn’den bana attıkları mesaj ile tanıştım. Güvenilir ve tecrübeli bir İK firması olduğunu anladıktan sonra bana gelen mesaja olumlu yanıt dönerek işe alım sürecimi başlattım. Ertesi gün hemen benimle iletişime geçerek çok kısa sürede bir görüşme ayarladık.',
      'Çok olumlu, sıcak ama bir o kadar da profesyonel geçen mülakatım sonrası kafamda neredeyse tüm sorulara cevap bulmuştum bile; sürece ve yaptıkları işe gerçekten çok hakim danışmanlar vardı. Görüşmelerim firma ile devam ederken iletişimimiz burada da kopmadı; hatta her aşamasında bu kadar yardımcı ve yanımda olmaları beni çok rahatlatmıştı. Yollarımızın Origo ile kesişmiş olmasından ve yeni işimden dolayı çok mutluyum. Tüm bu süreç için tüm ekibe ve çalışanlarına teşekkür ediyorum.',
    ],
  },
  {
    id: 'murat-arcioglu',
    name: 'Murat Arcıoğlu',
    company: 'Flormar',
    role: 'Expansion Manager',
    audience: 'aday',
    paragraphs: [
      'Sektördeki açık pozisyonları takip ederken Origo Danışmanlık firmasının uygun bir ilanını görerek başvuru yaptım ve kısa bir süre sonra Origo Danışmanlık tarafından aranarak ön görüşmeye davet edildim. Akabinde gerek Origo Danışmanlık gerekse de firma ile yaptığım görüşmeler sonucu pozisyona kabul edildim.',
      'Bu süreçler başvuru yapanlar için sıkıntılı geçmekte. Gerek iş tanımının doğru aktarılması, işe kabul edecek firmanın geri dönüşlerinin adaya iletilmesi, karşılıklı beklentilerin buluşması konularında Origo Danışmanlık yetkilileri benimle sıkı bir şekilde irtibatta kalarak tüm gelişmeleri bana hızla aktardılar. Sorunsuz ve hızlı geçen bu süreçte başta benimle ilgilenen danışmanlar ve tüm Origo Danışmanlık çalışanlarına teşekkür ederim.',
    ],
  },
  {
    id: 'ozge-ceyhan',
    name: 'Özge Ceyhan',
    company: 'Evyap',
    role: 'Teşvik Yöneticisi',
    audience: 'aday',
    paragraphs: [
      'Hafızalarımda etik değerlerini koruyarak, yapıcı ve nezaketli yaklaşım tarzları, profesyonel değerlendirme ve bakış açısına sahip, şu an severek çalıştığım iş yerimle buluşmamıza vesile olan Origo’ya kendilerini tanıma ve işbirliği fırsatını bulduğum için teşekkürlerimi bildiririm.',
    ],
  },
  {
    id: 'murat-okur',
    name: 'Murat Okur',
    company: 'Abank',
    role: 'Yazılım Mimarı',
    audience: 'aday',
    paragraphs: [
      'İşe alım sürecini yönetme konusundaki başarının ardında kişileri mutlu etme çabasının yattığına inanıyorum. Bu çaba, kişiyi yeterince tanıdıktan sonra, ona kendini geliştirebileceği, mutlu olabileceği en uygun seçenekleri sunmak ve kişinin bu seçenekleri en iyi şekilde değerlendirmesini sağlamaktadır. Tüm süreç boyunca bana sağladığınız güleryüz ve anlayış için teşekkür ederim.',
    ],
  },
  {
    id: 'serhat-sermen',
    name: 'Serhat Şermen',
    company: 'Continental',
    role: 'IT Uzmanı',
    audience: 'aday',
    paragraphs: [
      'Origo ile yapmış olduğum görüşme esnasında hiç tedirgin olmadım; aksine görüşme süresince kendime olan güvenim arttı. Çalışacağım yönetici ile ilgili çok doğru bilgilendirme yapıldı. Aynı şekilde yöneticimin de beni işe alım sürecine dahil etmesindeki en büyük etkenin Origo tarafındaki danışmanlar olduğunu söylemesi, sadece benim için değil yöneticim için de doğru çalışanın ben olduğunuzu düşünmeniz ve bu konuda ısrarcı olmanız bu işi çok doğru yönettiğinizi göstermiştir. Şu an çok keyif aldığım bir işte, saygı duyduğum bir yönetici ile çalışıyorum ve bundaki en önemli neden sizlerin öngörünüzdür. Bu nedenle Origo Danışmanlık’a teşekkür ederim.',
    ],
  },
];
