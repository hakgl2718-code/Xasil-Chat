import React, { useState } from "react";
import { Sparkles, Check, X, Shield, Lock, MessageSquare, Image, RefreshCw, FileText } from "lucide-react";
import { motion } from "motion/react";

interface PaywallProps {
  onClose: () => void;
  onSubscribe: () => void;
}

export const Paywall: React.FC<PaywallProps> = ({ onClose, onSubscribe }) => {
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'weekly'>('yearly');
  const [activeTab, setActiveTab] = useState<'pro' | 'max'>('max');
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(true);
  const [activeContractModal, setActiveContractModal] = useState<string | null>(null);

  const handleSubscribeClick = () => {
    if (!acceptedTerms) {
      alert("Ödeme işlemine devam edebilmek için lütfen satış sözleşmelerini ve ön bilgilendirme formunu onaylayınız.");
      return;
    }
    onSubscribe();
  };

  // Legal texts for compliance
  const getContractTitle = () => {
    switch (activeContractModal) {
      case 'mesafeli': return "Mesafeli Satış Sözleşmesi";
      case 'onbilgi': return "Ön Bilgilendirme Formu";
      case 'gizlilik': return "Gizlilik Politikası & KVKK";
      case 'iade': return "İptal ve İade Koşulları";
      default: return "";
    }
  };

  const getContractContent = () => {
    switch (activeContractModal) {
      case 'mesafeli':
        return `
          <h3><strong>MESAFELİ SATIŞ SÖZLEŞMESİ</strong></h3>
          <p><strong>1. TARAFLAR</strong></p>
          <p>İşbu Sözleşme, aşağıdaki taraflar arasında aşağıda belirtilen hüküm ve şartlar çerçevesinde imzalanmıştır.</p>
          <p><strong>ALICI (Tüketici):</strong><br>Xasİl Chat platformu üzerinden üyelik/servis satın alan kullanıcı.</p>
          <p><strong>SATICI:</strong><br><strong>Unvan:</strong> Xasİl Labs Yazılım Teknolojileri<br><strong>E-posta:</strong> hakgl2718@gmail.com<br><strong>Web:</strong> Xasİl Chat Platformu</p>
          
          <p><strong>2. SÖZLEŞMENİN KONUSU</strong></p>
          <p>İşbu Sözleşme'nin konusu, ALICI'nın SATICI'ya ait Xasİl Chat mobil/web uygulaması üzerinden elektronik ortamda siparişini verdiği, aşağıda nitelikleri ve satış fiyatı belirtilen dijital içerik/yapay zeka abonelik hizmetinin satışı ve teslimi ile ilgili olarak 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri gereğince tarafların hak ve yükümlülüklerinin saptanmasıdır.</p>
          
          <p><strong>3. SÖZLEŞME KONUSU HİZMET VE BEDELİ</strong></p>
          <p>Seçilen plana göre dijital yapay zeka asistanı aboneliğidir:<br>
          - <strong>Xasİl PRO Aylık Plan:</strong> 300 TL (KDV Dahil)<br>
          - <strong>Xasİl MAX PRO Aylık Plan:</strong> 549 TL (KDV Dahil)<br>
          Ödemeler PayTR entegrasyonu, kredi/banka kartı veya anlaşmalı mobil ödeme (GSM Operatörleri) kanalıyla peşin olarak tahsil edilir.</p>
          
          <p><strong>4. TESLİMAT ŞEKLİ VE SÜRESİ</strong></p>
          <p>Sözleşme konusu hizmet, dijital içerik (yapay zeka modeli erişimi ve görsel çizim özellikleri) niteliğinde olup, ALICI'nın ödemeyi başarıyla tamamlamasının hemen ardından elektronik ortamda ALICI'nın Xasİl Chat hesabına anında tanımlanarak aktif edilir. Herhangi bir fiziki teslimat bulunmamaktadır.</p>
          
          <p><strong>5. CAYMA HAKKI VE İSTİSNALARI</strong></p>
          <p>Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesinin (g) bendi uyarınca, <strong>"elektronik ortamda anında ifa edilen hizmetler veya tüketiciye anında teslim edilen gayrimaddi mallara ilişkin sözleşmelerde"</strong> tüketici cayma hakkını kullanamaz. Satın alınan paketler anında hesaba tanımlandığından cayma hakkı kapsamında değildir. Ancak memnuniyetiniz kapsamında 30 gün içinde teknik sorunlar durumunda hakgl2718@gmail.com adresi üzerinden destek sağlanmaktadır.</p>
          
          <p><strong>6. YÜRÜRLÜK</strong></p>
          <p>ALICI, işbu Sözleşme'yi elektronik ortamda onaylayarak kabul ettiğinde, Sözleşme tüm hükümleriyle birlikte yürürlüğe girmiş sayılır.</p>
        `;
      case 'onbilgi':
        return `
          <h3><strong>ÖN BİLGİLENDİRME FORMU</strong></h3>
          <p>İşbu Ön Bilgilendirme Formu, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri uyarınca, ALICI'yı mesafeli satış sözleşmesi kurulmadan önce bilgilendirmek amacıyla hazırlanmıştır.</p>
          
          <p><strong>1. SATICI BİLGİLERİ</strong><br>
          <strong>Unvan:</strong> Xasİl Labs Yazılım Teknolojileri<br>
          <strong>E-posta:</strong> hakgl2718@gmail.com</p>
          
          <p><strong>2. SÖZLEŞME KONUSU HİZMETİN ÖZELLİKLERİ</strong><br>
          - <strong>Hizmet Türü:</strong> Dijital Yapay Zeka Asistanı ve Görsel Çizim Aboneliği<br>
          - <strong>Kullanım Süresi:</strong> 1 Ay (Seçilen paket bazında aylık yinelenen abonelik)<br>
          - <strong>Erişim Kanalları:</strong> Web, mobil ve entegre arayüzler</p>
          
          <p><strong>3. ÖDEME VE FİYAT BİLGİLERİ</strong><br>
          Tüm vergiler dahil satış fiyatları:<br>
          - <strong>Xasİl PRO Plan:</strong> Aylık 300 TL<br>
          - <strong>Xasİl MAX PRO Plan:</strong> Aylık 549 TL<br>
          Ödemeler PayTR Sanal Pos ve Mobil Ödeme (GSM / Operatör faturası) altyapısı ile güvenli SSL sertifikalı sayfada gerçekleştirilir.</p>
          
          <p><strong>4. CAYMA HAKKI BİLGİLENDİRMESİ</strong><br>
          Satın alınan hizmet "elektronik ortamda anında ifa edilen hizmet" olduğundan mevzuat gereği cayma hakkı bulunmamaktadır. Sipariş onaylandığı an dijital teslimat gerçekleşir.</p>
          
          <p><strong>5. ŞİKAYET VE ÇÖZÜM KANALLARI</strong><br>
          ALICI, hizmete ilişkin her türlü şikayet ve talebini doğrudan hakgl2718@gmail.com adresine iletebilir. Başvurular en geç 48 saat içinde incelenerek çözüme kavuşturulacaktır.</p>
        `;
      case 'gizlilik':
        return `
          <h3><strong>GİZLİLİK POLİTİKASI VE KVKK AYDINLATMA METNİ</strong></h3>
          <p>Xasİl Labs olarak kişisel verilerinizin güvenliğine ve gizliliğine büyük önem veriyoruz. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca veri sorumlusu sıfatıyla sizleri bilgilendiriyoruz.</p>
          
          <p><strong>1. İŞLENEN KİŞİSEL VERİLERİNİZ</strong><br>
          Sadece sisteme kaydolurken verdiğiniz e-posta adresi, sohbet geçmişiniz, oluşturduğunuz yapay zeka görselleri ve ödeme işlem kanalı bilgileri (kart numaranızın tamamı kesinlikle sistemlerimizde tutulmaz, doğrudan PayTR veya aracı ödeme kuruluşu tarafından işlenir) işlenmektedir.</p>
          
          <p><strong>2. VERİLERİN İŞLENME AMAÇLARI</strong><br>
          - Yapay zeka servislerinin kesintisiz sunulması,<br>
          - Üyelik doğrulaması ve güvenliğin sağlanması,<br>
          - PayTR ve mobil ödeme entegrasyonu ile faturalandırma ve ödeme işlemlerinin yapılması,<br>
          - Kullanıcı deneyiminin iyileştirilmesi ve teknik sorunların çözülmesi.</p>
          
          <p><strong>3. KİŞİSEL VERİLERİN AKTARILMASI</strong><br>
          Kişisel verileriniz, yasal yükümlülükler hariç olmak üzere, üçüncü şahıslara reklam amaçlı satılmaz veya aktarılmaz. Ödeme bilgileri şifreli olarak PayTR Ödeme Hizmetleri A.Ş. altyapısına iletilir.</p>
          
          <p><strong>4. VERİ SAHİBİNİN HAKLARI</strong><br>
          KVKK 11. maddesi kapsamında, hakgl2718@gmail.com adresine yazarak verilerinizin silinmesini, güncellenmesini veya işlenip işlenmediğini öğrenmeyi talep edebilirsiniz.</p>
        `;
      case 'iade':
        return `
          <h3><strong>İPTAL VE İADE KOŞULLARI</strong></h3>
          <p>Xasİl Labs bünyesinde sunulan tüm dijital hizmetlerin iptal ve iade prosedürü aşağıda açıklanmıştır.</p>
          
          <p><strong>1. ABONELİK İPTALİ</strong><br>
          Kullanıcılar satın aldıkları Xasİl PRO veya MAX PRO paketlerini istedikleri zaman iptal edebilirler. İptal işlemi gerçekleştirildiğinde, mevcut kullanım dönemi sonuna kadar premium özelliklerden faydalanmaya devam edilir; sonraki dönemde yenileme yapılmaz ve ek bir ücret tahsil edilmez.</p>
          
          <p><strong>2. ÜCRET İADE ŞARTLARI</strong><br>
          Mevzuat gereği anında teslim edilen dijital içeriklerde yasal iade hakkı bulunmamakla birlikte, Xasİl Labs müşteri memnuniyeti politikası gereği:<br>
          - Satın alma sonrasında teknik bir arıza nedeniyle hizmetten hiç yararlanılamamışsa,<br>
          - Yetkisiz kart veya mobil ödeme işlemi gerçekleşmiş ve bu durum belgelenmişse,<br>
          - İlk 14 gün içinde hiçbir yapay zeka sorgusu yapılmamışsa,<br>
          talebiniz üzerine tam ücret iadesi yapılır.</p>
          
          <p><strong>3. İADE SÜRECİ</strong><br>
          İade taleplerinizi hakgl2718@gmail.com adresine kullanıcı bilgileriniz ve ödeme dekontunuzla iletmeniz gerekmektedir. Onaylanan iadeler PayTR veya ilgili Mobil Ödeme operatörü üzerinden 3-10 iş günü içerisinde ödeme yaptığınız karta/faturanıza iade edilir.</p>
        `;
      default: return "";
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#080b13] dark-gradient-bg flex flex-col justify-between p-5 md:p-10 relative overflow-hidden text-white">
      {/* Top Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer z-50"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Background Glow */}
      <div className="absolute top-0 right-10 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl animate-pulse-glow" />

      {/* Header */}
      <div className="text-center mt-8 z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3 tracking-wide uppercase">
          <Sparkles className="w-3.5 h-3.5 animate-spin" /> PRO & MAX SÜRÜME GEÇİN
        </span>
        <h2 className="text-2xl md:text-3.5xl font-extrabold tracking-tight px-2 leading-tight">
          Bugün tüm XASİL CHAT özelliklerine erişin
        </h2>
        <p className="text-emerald-400 font-semibold text-sm mt-1.5 flex items-center justify-center gap-1.5">
          <Shield className="w-4 h-4 fill-emerald-400/20" /> 30 Günlük Para İade Garantisi!
        </p>
      </div>

      {/* Plan selection Pro/Max */}
      <div className="max-w-md mx-auto w-full mt-6 z-10">
        <div className="grid grid-cols-2 p-1 bg-slate-950/80 rounded-xl border border-white/5 mb-6">
          <button 
            onClick={() => {
              setActiveTab('pro');
              setSelectedPlan('weekly'); // will represent monthly standard
            }}
            className={`py-2.5 text-center rounded-lg text-sm font-bold transition-all cursor-pointer ${activeTab === 'pro' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
          >
            PRO
          </button>
          <button 
            onClick={() => {
              setActiveTab('max');
              setSelectedPlan('yearly'); // will represent max pro monthly/special
            }}
            className={`py-2.5 text-center rounded-lg text-sm font-bold transition-all cursor-pointer ${activeTab === 'max' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            MAX PRO
          </button>
        </div>

        {/* Feature List */}
        <div className="space-y-3 px-1 mb-6">
          {[
            { label: "Sınırsız Sohbet", desc: "XASİL 2.5 ve XASİL 3.0 modelleri ile sınırsız, kesintisiz sohbet hakkı", active: true },
            { label: "XAsil Banana Görsel Çizici", desc: "Yapay zeka ile anında sınırsız yüksek çözünürlüklü sanatsal görsel oluşturma", active: true },
            { label: "XASİL 3.0 Derin Analiz", desc: "Karmaşık kodlama, detaylı araştırma ve derin akıl yürütme için XASİL 3.0 modeline tam erişim", active: activeTab === 'max' },
            { label: "Gelişmiş Dosya & PDF Analizi", desc: "Yüklediğiniz PDF, resim ve belgeleri anında sorgulama ve özetleme", active: activeTab === 'max' },
            { label: "Reklamsız Deneyim", desc: "Kesintisiz ve ışık hızında yerli sunucu altyapısıyla akıcı kullanım", active: true }
          ].map((feature, i) => (
            <div key={i} className={`flex items-start gap-3 transition-opacity ${feature.active ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${feature.active ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-slate-900 text-slate-600 border border-white/5'}`}>
                {feature.active ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white leading-none">{feature.label}</h4>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Purchase option boxes */}
        <div className="space-y-3">
          {activeTab === 'pro' ? (
            <>
              {/* Monthly Card for PRO */}
              <div 
                onClick={() => setSelectedPlan('weekly')}
                className="relative p-4 rounded-xl border border-blue-500 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 shadow-lg shadow-blue-500/5 cursor-pointer transition-all flex items-center justify-between"
              >
                <div className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-full bg-blue-500 text-[9px] font-extrabold text-white uppercase tracking-wider shadow">
                  EN POPÜLER
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border border-blue-500 text-blue-400 flex items-center justify-center shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-white">PRO ÜYELİK</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Sınırsız Sohbet & Görsel Çizici</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-white">300 TL</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Aylık</div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Monthly Card for MAX PRO */}
              <div 
                onClick={() => setSelectedPlan('yearly')}
                className="relative p-4 rounded-xl border border-blue-500 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 shadow-lg shadow-blue-500/5 cursor-pointer transition-all flex items-center justify-between"
              >
                <div className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[9px] font-extrabold text-slate-950 uppercase tracking-wider shadow">
                  MAKSİMUM GÜÇ & ANALİZ
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border border-blue-500 text-blue-400 flex items-center justify-center shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-white">MAX PRO ÜYELİK</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Derin Analiz XASİL 3.0 & Dosya Analizi</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-white">549 TL</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Aylık</div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* PayTR Compliance Checkbox */}
        <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-white/5 flex items-start gap-2.5">
          <input 
            type="checkbox" 
            id="paytr_terms_check" 
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5 accent-blue-500 w-4 h-4 cursor-pointer rounded border-white/10 text-blue-500 focus:ring-0 focus:ring-offset-0 bg-slate-900"
          />
          <label htmlFor="paytr_terms_check" className="text-[10.5px] leading-snug text-slate-400 select-none cursor-pointer">
            <span 
              onClick={(e) => { e.preventDefault(); setActiveContractModal('onbilgi'); }}
              className="text-blue-400 hover:underline font-bold"
            >
              Ön Bilgilendirme Koşullarını
            </span>
            ,{" "}
            <span 
              onClick={(e) => { e.preventDefault(); setActiveContractModal('mesafeli'); }}
              className="text-blue-400 hover:underline font-bold"
            >
              Mesafeli Satış Sözleşmesini
            </span>
            {" "}ve{" "}
            <span 
              onClick={(e) => { e.preventDefault(); setActiveContractModal('gizlilik'); }}
              className="text-blue-400 hover:underline font-bold"
            >
              Gizlilik Politikasını
            </span>{" "}
            okudum ve onaylıyorum. Mobil ödemelerde bedelin faturama yansıtılacağını kabul ediyorum.
          </label>
        </div>
      </div>

      {/* CTA Button and bottom badges */}
      <div className="max-w-md mx-auto w-full space-y-4 text-center z-10 mt-6">
        <motion.button
          onClick={handleSubscribeClick}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:opacity-90 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 cursor-pointer text-base transition-all ${!acceptedTerms && 'opacity-50 cursor-not-allowed'}`}
        >
          Devam
        </motion.button>
        
        <p className="text-xs text-blue-400 font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5">
          <Lock className="w-3.5 h-3.5" /> %100 GÜVENLİ PAYTR & MOBİL ÖDEME ALTYAPISI
        </p>

        {/* Footer info links */}
        <div className="text-[10.5px] text-slate-500 flex flex-wrap justify-center items-center gap-x-3 gap-y-1.5 border-t border-white/5 pt-3">
          <button onClick={() => setActiveContractModal('mesafeli')} className="hover:text-blue-400 hover:underline cursor-pointer">Mesafeli Satış</button>
          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
          <button onClick={() => setActiveContractModal('onbilgi')} className="hover:text-blue-400 hover:underline cursor-pointer">Ön Bilgilendirme</button>
          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
          <button onClick={() => setActiveContractModal('gizlilik')} className="hover:text-blue-400 hover:underline cursor-pointer">Gizlilik & KVKK</button>
          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
          <button onClick={() => setActiveContractModal('iade')} className="hover:text-blue-400 hover:underline cursor-pointer">İade & İptal</button>
        </div>
      </div>

      {/* Fully Functional Contract Modal Window */}
      {activeContractModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[9999]">
          <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-950/60">
              <div className="flex items-center gap-2 text-blue-400">
                <FileText className="w-5 h-5" />
                <h3 className="font-bold text-white text-base md:text-lg">{getContractTitle()}</h3>
              </div>
              <button 
                onClick={() => setActiveContractModal(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto text-slate-300 text-xs md:text-sm space-y-4 leading-relaxed contract-html-content select-text">
              <div dangerouslySetInnerHTML={{ __html: getContractContent() }} />
            </div>
            <div className="p-4 border-t border-white/5 bg-slate-950/60 flex justify-end gap-3">
              <button 
                onClick={() => setActiveContractModal(null)}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer"
              >
                Okudum, Anladım
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
