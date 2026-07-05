"use client";

import { Reveal } from "@/components/ui/Reveal";

export default function Privacy() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(184,115,51,0.10),transparent_60%)]" />

      <div className="relative mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-32">
        <Reveal>
          <span className="font-mono text-[10px] tracking-[0.4em] text-glow">
            GİZLİLİK POLİTİKASI / PRIVACY POLICY
          </span>
        </Reveal>

        <Reveal i={1}>
          <h1 className="mt-8 font-display text-5xl font-medium leading-tight tracking-tight text-mist md:text-6xl">
            Gizlilik Politikası
          </h1>
        </Reveal>

        <Reveal i={2}>
          <p className="mt-6 text-sm text-fog">Son güncelleme: Mart 2026</p>
        </Reveal>

        <div className="mt-12 space-y-8 font-sans leading-relaxed text-fog">
          <Reveal i={3}>
            <section>
              <h2 className="text-xl font-semibold text-mist">1. Kişisel Verilerin İşlenmesi</h2>
              <p className="mt-4">
                xxxxxx olarak web sitemizi ziyaret ettiğinizde yalnızca iletişim formları aracılığıyla
                ilettiğiniz ad, soyad ve e-posta adresi gibi bilgileri toplarız. Bu bilgiler yalnızca
                talebinize yanıt vermek amacıyla kullanılır; üçüncü taraflarla paylaşılmaz.
              </p>
            </section>
          </Reveal>

          <Reveal i={4}>
            <section>
              <h2 className="text-xl font-semibold text-mist">2. Çerezler</h2>
              <p className="mt-4">
                Sitemiz, oturum yönetimi ve kullanıcı deneyimini iyileştirmek amacıyla teknik çerezler
                kullanmaktadır. Analitik veya pazarlama amaçlı çerez kullanılmamaktadır.
              </p>
            </section>
          </Reveal>

          <Reveal i={5}>
            <section>
              <h2 className="text-xl font-semibold text-mist">3. Veri Güvenliği</h2>
              <p className="mt-4">
                Kişisel verileriniz güvenli sunucularda saklanmakta olup yetkisiz erişime karşı endüstri
                standardı önlemlerle korunmaktadır.
              </p>
            </section>
          </Reveal>

          <Reveal i={6}>
            <section>
              <h2 className="text-xl font-semibold text-mist">4. Haklarınız</h2>
              <p className="mt-4">
                6698 sayılı KVKK kapsamında verilerinize erişme, düzeltme veya silinmesini talep etme
                hakkına sahipsiniz. Talepleriniz için xxxx@xxxxx.com adresine yazabilirsiniz.
              </p>
            </section>
          </Reveal>

          <Reveal i={7}>
            <section>
              <h2 className="text-xl font-semibold text-mist">5. İletişim</h2>
              <p className="mt-4">
                Gizlilik politikamıza ilişkin sorularınız için: xxxxx@xxxxx.com
              </p>
            </section>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 font-sans text-sm text-glow transition-colors hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M19 12H5M12 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              İletişime dön
            </a>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
