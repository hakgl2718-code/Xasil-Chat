import { ChatModel, PromptCategory } from "./types";

export const AVAILABLE_MODELS: ChatModel[] = [
  {
    id: "llama-3-70b",
    name: "XASİL 3.0",
    provider: "XASİL LABS",
    description: "Yüksek akıl yürütme, derin analiz ve karmaşık kodlama yeteneğine sahip en güçlü yerli yapay zeka modelimiz.",
    icon: "Cpu"
  },
  {
    id: "llama-3-8b",
    name: "XASİL 2.5",
    provider: "XASİL LABS",
    description: "Işık hızında anlık yanıtlar sunan, günlük pratik aramalar ve çözümler için optimize edilmiş hızlı yerli yapay zeka modelimiz.",
    icon: "Zap"
  }
];

export const CAROUSEL_SHORTCUTS = [
  { id: "voice", label: "Yapay Zeka ile Konuş", emoji: "🎙️", placeholder: "Sizinle sesli sohbet ediyormuş gibi konuşun..." },
  { id: "vision", label: "Fotoğraflarla sor", emoji: "🖼️", placeholder: "Bir fotoğraf yükleyin ve üzerinde tartışalım..." },
  { id: "image", label: "Görsel Oluştur", emoji: "🎨", placeholder: "Lütfen hayalinizdeki görseli detaylıca tarif edin..." },
  { id: "document", label: "Belge yükle", emoji: "📁", placeholder: "PDF veya Word belgenizi analiz etmem için yükleyin..." },
  { id: "solve", label: "Fotoğraf çek ve çöz", emoji: "📸", placeholder: "Çözmemi istediğiniz sorunun veya metnin resmini çekip gönderin..." },
  { id: "web_search", label: "Web Araması", emoji: "🌐", placeholder: "İnternette güncel bilgi araması yapmak istediğiniz konuyu yazın..." },
  { id: "edit_img", label: "Görseli düzenle", emoji: "✏️", placeholder: "Mevcut bir görselde yapmak istediğiniz değişiklikleri yazın..." }
];

export const EXPLORE_CATEGORIES: PromptCategory[] = [
  {
    id: "tavsiye",
    title: "Tavsiye Al",
    description: "Seyahat, film, kitap ve yaşam tavsiyeleri alın",
    items: [
      { label: "Seyahat Rotası", prompt: "Bana bütçeme ve süreye uygun, popüler turistik yerlerin yanı sıra gizli kalmış lokal lezzet noktalarını da içeren detaylı bir seyahat rotası çıkar. Ulaşım ve konaklama ipuçları da ekle.", emoji: "✈️" },
      { label: "Film Önerisi", prompt: "Bugün izlemek için bana sürükleyici, yüksek puanlı ve ters köşe senaryosu olan bir film öner. Filmin konusunu spoiler vermeden kısaca özetle ve neden izlemem gerektiğini belirt.", emoji: "🎬" },
      { label: "Kitap Önerisi", prompt: "Okuması akıcı, zihin açıcı ve insana farklı bakış kazandıran sürükleyici bir kitap öner. Kitabın ana temasını ve seni neden etkilediğini açıklayarak anlat.", emoji: "📚" },
      { label: "Hediye Fikri", prompt: "Özel bir gün için yaratıcı, akılda kalıcı ve karşı tarafı mutlu edecek anlamlı hediye fikirleri listele. Farklı bütçe aralıklarına hitap eden seçenekler sun.", emoji: "🎁" }
    ]
  },
  {
    id: "tebrik",
    title: "Tebrik Mesajları",
    description: "Doğum günleri, düğünler ve başarılar için samimi tebrikler",
    items: [
      { label: "Doğum Günü", prompt: "Samimi, içten, hem biraz duygusal hem de neşeli, sıradan olmayan harika bir doğum günü kutlama mesajı yaz.", emoji: "🎂" },
      { label: "Yeni İş Tebriği", prompt: "Yeni bir işe başlayan arkadaşım/yakınım için profesyonel ama aynı zamanda samimi ve motive edici bir tebrik mesajı hazırla.", emoji: "💼" },
      { label: "Yılbaşı Mesajı", prompt: "Yeni yıl için umut dolu, enerjik, mutluluk ve başarı dileyen, sosyal medyada veya mesajlaşmada paylaşılabilecek şık bir yeni yıl kutlama metni yaz.", emoji: "🌟" }
    ]
  },
  {
    id: "isim",
    title: "İsim Fikirleri",
    description: "Markanız, evcil hayvanınız veya projeleriniz için isimler",
    items: [
      { label: "Yapay Zeka Start-up", prompt: "Yenilikçi, akılda kalıcı, global pazara uyumlu ve teknolojik hissettiren yeni nesil bir yapay zeka start-up şirketi için özgün isim önerileri ve kısa anlamlarını listele.", emoji: "⚡" },
      { label: "Kedi İsmi", prompt: "Kediler için sevimli, karakterine uyabilecek,karizmatik veya kulağa hoş gelen popüler ve nadir isimlerden oluşan yaratıcı bir liste yap.", emoji: "🐱" },
      { label: "YouTube Kanalı", prompt: "YouTube'da dikkat çekici, akılda kalıcı, arama hacmi yüksek ve niş alanlara hitap edebilecek kanal ismi fikirleri öner.", emoji: "📹" }
    ]
  },
  {
    id: "social",
    title: "Sosyal Medya",
    description: "Instagram, Twitter, LinkedIn ve YouTube için içerikler",
    items: [
      { label: "Instagram Caption", prompt: "Instagram'da paylaşacağım etkileyici bir fotoğraf için dikkat çeken, trend hashtag'ler içeren, beğeni ve etkileşim artıracak yaratıcı bir açıklama (caption) yaz.", emoji: "📸" },
      { label: "LinkedIn Gönderisi", prompt: "LinkedIn'de profesyonel ağın dikkatini çekecek, sektörel bir başarıyı veya düşünceyi aktaran, etkileşimi yüksek ve okunabilirliği kolay bir gönderi metni hazırla.", emoji: "🤝" },
      { label: "Twitter Flood", prompt: "Twitter (X) üzerinde okuyucuyu merakta bırakacak, bilgi verici ve viral olma potansiyeli yüksek, akıcı maddeler halinde bir flood (zincir) metni oluştur.", emoji: "🐦" }
    ]
  },
  {
    id: "business",
    title: "İş Dünyası",
    description: "E-postalar, pazarlama stratejileri ve sunum taslakları",
    items: [
      { label: "Resmi E-posta", prompt: "Müşterimize projedeki gecikmeyi açıklayan, nazik ve profesyonel bir durum güncelleme e-postası yazar mısın?", emoji: "📧" },
      { label: "Pazarlama Sloganı", prompt: "Sürdürülebilir, organik malzemelerden üretilen bir kahve markası için 10 adet etkileyici pazarlama sloganı üretir mısın?", emoji: "☕" },
      { label: "Toplantı Gündemi", prompt: "Haftalık tasarım revizyonu ve sprint planlama toplantısı için 45 dakikalık verimli bir toplantı gündemi taslağı hazırlar mısın?", emoji: "⏱️" }
    ]
  },
  {
    id: "academic",
    title: "Akademik Yardım",
    description: "Özetleme, araştırma konuları ve dil öğrenimi",
    items: [
      { label: "Metin Özetleme", prompt: "Aşağıdaki karmaşık bilimsel metni, 10 yaşındaki bir çocuğun anlayabileceği şekilde basitçe özetler misin?", emoji: "📝" },
      { label: "İngilizce Pratik", prompt: "Benimle başlangıç düzeyinde İngilizce sohbet edebilir misin? Hatalarım olduğunda beni nazikçe düzeltip açıklamasını yapar mısın?", emoji: "🇬🇧" },
      { label: "Kod Açıklaması", prompt: "Özyinelemeli (recursive) fonksiyonların çalışma mantığını ve çağrı yığınını (call stack) anlaşılır bir dille açıklar mısın?", emoji: "💻" }
    ]
  }
];
