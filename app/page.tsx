import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { getAllPosts } from '@/lib/blog';
import HeroArt from '@/components/HeroArt';
import FrcmDiagram from '@/components/FrcmDiagram';
import {
  IconShield, IconLayers, IconFeather, IconWind, IconFlame, IconClock,
  IconRuler, IconLeaf, IconCheck, IconArrow, IconPhone, IconMail, IconPin,
  IconBuilding, IconDoc, IconClipboard,
} from '@/components/icons';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const benefits = [
  { icon: <IconFeather />, title: 'Ne opterećuje kuću', text: 'Tanak sloj žbuke s mrežicom praktički ne dodaje masu. To je važno jer svaka dodatna masa pri potresu povećava opterećenje na konstrukciju.' },
  { icon: <IconWind />, title: 'Zid i dalje diše', text: 'Mineralna žbuka propušta vodenu paru jednako kao i sam zid, pa se vlaga ne zadržava u zidu — za razliku od epoksidnih (FRP) sustava.' },
  { icon: <IconFlame />, title: 'Otporno na požar', text: 'Cementna žbuka podnosi visoke temperature. U sustavu nema polimera koji na vatri omekšava i gubi nosivost.' },
  { icon: <IconRuler />, title: 'Debljina svega 10–15 mm', text: 'Ojačanje se nanosi izvana, kao tanka „koža" preko fasade — bez rušenja i bez gubitka korisnog prostora u kući.' },
  { icon: <IconShield />, title: 'Popušta postupno, ne naglo', text: 'Kruti FRP zna puknuti bez najave; FRCM pri preopterećenju postupno popušta, što je pri potresu znatno sigurnije.' },
  { icon: <IconLeaf />, title: 'Ne korodira', text: 'Vlakna od karbona, stakla ili bazalta ne korodiraju poput čelične armature ili čeličnih ploča — traju bez održavanja.' },
];

const steps = [
  { t: 'Pregled i snimanje stanja', d: 'Izlazimo na teren, procjenjujemo oštećenja zidova i zajedno s ovlaštenim inženjerom određujemo potrebnu razinu obnove.' },
  { t: 'Projekt ojačanja', d: 'Izrađujemo statički proračun i projekt konstrukcijskog ojačanja prema Eurokodovima i Tehničkom propisu — to je temelj za ovlašteni nalaz.' },
  { t: 'Priprema podloge', d: 'Čistimo zid, saniramo pukotine i vlažimo podlogu kako bi mineralna žbuka dobro prionula.' },
  { t: 'Ugradnja FRCM sustava', d: 'Nanosimo prvi sloj žbuke, utiskujemo mrežicu od vlakana i prekrivamo je završnim slojem. Koristimo certificirane (CE/ETA) materijale.' },
  { t: 'Završna obrada i dokumentacija', d: 'Uređujemo fasadu po dogovoru i predajemo svu dokumentaciju za obnovu ili samoobnovu i za izradu ovlaštenog nalaza.' },
];

const applications = [
  { t: 'Zidovi kuća i zgrada', d: 'Ojačanje nosivih zidova u poprečnoj i uzdužnoj osi te protiv prevrtaja izvan ravnine — tipično za stare opečne i kamene kuće.' },
  { t: 'Svodovi i lukovi', d: 'Ojačanje svodova, lukova i stropnih konstrukcija bez zadiranja u njihov izvorni izgled.' },
  { t: 'Stupovi', d: 'Ovijanje stupova mrežicom radi veće nosivosti i boljeg ponašanja pri potresu.' },
  { t: 'Povijesne građevine', d: 'Rješenje kompatibilno sa starim materijalima, prikladno za zaštićenu graditeljsku baštinu.' },
];

const faqs = [
  { q: 'Što je FRCM?', a: 'FRCM (Fabric Reinforced Cementitious Matrix) je sustav ojačanja u kojem se mrežica od visokočvrstih vlakana ugrađuje u mineralnu (cementnu ili vapnenu) žbuku. Vlakna preuzimaju vlačna naprezanja koja zid sam ne može podnijeti, a žbuka ih štiti i povezuje sa ziđem — tako zid postaje otporniji na potres.' },
  { q: 'Je li FRCM prihvatljiv za obnovu financiranu iz Fonda?', a: 'Jest. Konstrukcijsko ojačanje FRCM sustavom izvodi se prema projektu ovlaštenog inženjera, s certificiranim (CE/ETA) materijalima i uz svu dokumentaciju potrebnu za izradu ovlaštenog nalaza. Kod samoobnove sami birate izvođače, država financira troškove konstrukcijske obnove (isplata i unaprijed), a vi čuvate sve račune radi priznavanja troškova.' },
  { q: 'Treba li rušiti zidove ili se iseliti?', a: 'U pravilu ne. FRCM se najčešće nanosi izvana, kao tanki sloj preko fasade, pa su radovi u unutrašnjosti minimalni. Brži su i manje prljavi od klasičnog rušenja i betoniranja.' },
  { q: 'Zašto FRCM, a ne beton ili čelik?', a: 'FRCM dodaje zanemarivu masu (za razliku od betonskih košuljica i čelika koji znatno opterećuju konstrukciju), ne korodira, propušta paru pa zid diše, otporan je na požar i znatno je tanji. Uz to se dobro slaže sa starim ziđem i slabim vapnenim mortom.' },
  { q: 'Radite li na području Siska i Petrinje?', a: 'Da. Pokrivamo Sisačko-moslavačku županiju (Sisak, Petrinja, Glina) te Zagreb i Zagrebačku županiju — područja koja su potresi 2020. najteže pogodili.' },
];

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true"><HeroArt /></div>
        <div className="container hero__inner">
          <span className="hero__eyebrow">FRCM · Potresna obnova · Samoobnova</span>
          <h1>
            FRCM ojačanje zidova za <span className="accent">potresnu obnovu</span> kuća
          </h1>
          <p className="hero__lead">
            Suvremeni sustav konstrukcijskog ojačanja zidova za obnovu i samoobnovu nakon
            potresa. Tanak i paropropustan sloj koji se ugrađuje bez rušenja — pouzdano
            rješenje za kuće u Sisku, Petrinji i Zagrebu.
          </p>
          <div className="hero__cta">
            <a className="btn btn--light btn--lg" href={`tel:${site.phonePrimaryE164}`}>
              <IconPhone /> Zatražite procjenu
            </a>
            <Link className="btn btn--ghost btn--lg" href="/#frcm">
              Kako FRCM radi <IconArrow />
            </Link>
          </div>
          <ul className="hero__trust">
            <li><IconCheck /> CE / ETA certificirani materijali</li>
            <li><IconCheck /> Projekt i izvedba na jednom mjestu</li>
            <li><IconCheck /> Sisak · Petrinja · Zagreb</li>
          </ul>
        </div>
      </section>

      {/* STATS */}
      <section className="section" aria-label="Ključni podaci">
        <div className="container">
          <div className="stats">
            <div className="stat"><b>M6,2</b><span>potres kod Petrinje, 29.12.2020.</span></div>
            <div className="stat"><b>~10 mm</b><span>debljina FRCM sloja</span></div>
            <div className="stat"><b>≈ 0 kg</b><span>dodatne mase na konstrukciji</span></div>
            <div className="stat"><b>2</b><span>ključna područja: Sisak i Zagreb</span></div>
          </div>
        </div>
      </section>

      {/* ŠTO JE FRCM */}
      <section className="section section--white" id="frcm">
        <div className="container split">
          <div>
            <span className="eyebrow">Što je FRCM</span>
            <h2>Mrežica od vlakana u mineralnoj žbuci — tanka „košulja" koja drži zid na okupu</h2>
            <p className="lead">
              FRCM (<em>Fabric Reinforced Cementitious Matrix</em>) je suvremeni sustav
              ojačanja u kojem se otvorena mrežica od visokočvrstih vlakana ugrađuje između
              dva tanka sloja mineralne žbuke. Vlakna preuzimaju vlačna naprezanja koja staro
              ziđe samo teško podnosi, a žbuka ih štiti i povezuje s podlogom.
            </p>
            <ul className="ticklist">
              <li><IconCheck /> Vlakna: karbon, staklo ili bazalt — bez korozije</li>
              <li><IconCheck /> Mineralna matrica kompatibilna sa starim ziđem i vapnenim mortom</li>
              <li><IconCheck /> Izvodi se izvana, preko fasade — bez rušenja</li>
              <li><IconCheck /> Postupno popuštanje umjesto naglog loma</li>
            </ul>
          </div>
          <div className="card" style={{ padding: 22 }}>
            <FrcmDiagram />
          </div>
        </div>
      </section>

      {/* PREDNOSTI */}
      <section className="section" id="prednosti">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Zašto FRCM</span>
            <h2>Zašto je FRCM vrhunski izbor za obnovu</h2>
            <p className="lead">
              Šest razloga zbog kojih FRCM nadmašuje i klasičnu sanaciju betonom/čelikom i
              epoksidne (FRP) sustave — posebno na starim zidanim kućama.
            </p>
          </div>
          <div className="grid grid-3">
            {benefits.map((b) => (
              <article key={b.title} className="card card--hover feature">
                <div className="icon-badge">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* USPOREDBA */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Usporedba</span>
            <h2>FRCM naspram klasičnih metoda ojačanja</h2>
          </div>
          <div className="compare-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th>Svojstvo</th>
                  <th>FRCM (mrežica + žbuka)</th>
                  <th>Betonska košuljica / čelik</th>
                  <th>FRP (karbon + epoksid)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Dodatna masa na konstrukciju</td><td className="yes">Zanemariva</td><td className="no">Velika</td><td className="yes">Mala</td></tr>
                <tr><td>Debljina sloja</td><td className="yes">~10–15 mm</td><td className="no">50–100 mm+</td><td className="yes">Vrlo tanko</td></tr>
                <tr><td>Zid diše (paropropusnost)</td><td className="yes">Da</td><td className="no">Ograničeno</td><td className="no">Ne</td></tr>
                <tr><td>Otpornost na vatru</td><td className="yes">Visoka</td><td className="yes">Visoka</td><td className="no">Slaba</td></tr>
                <tr><td>Nanošenje na vlažnu/neravnu podlogu</td><td className="yes">Da</td><td className="yes">Da</td><td className="no">Ne</td></tr>
                <tr><td>Korozija</td><td className="yes">Nema</td><td className="no">Moguća (čelik)</td><td className="yes">Nema</td></tr>
                <tr><td>Kompatibilnost sa starim ziđem</td><td className="yes">Odlična</td><td className="no">Slaba</td><td className="no">Slaba</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PROCES */}
      <section className="section" id="proces">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Kako radimo</span>
            <h2>Proces ugradnje — od procjene do ovlaštenog nalaza</h2>
            <p className="lead">Projektiranje i izvedbu vodimo na jednom mjestu, pa se ne morate brinuti oko usklađivanja više izvođača.</p>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <div key={s.t} className="step">
                <div className="step__num">{i + 1}</div>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POTRESNA OBNOVA — Sisak / Zagreb */}
      <section className="section section--navy" id="obnova">
        <div className="container split">
          <div>
            <span className="eyebrow">Obnova i samoobnova</span>
            <h2>Obnova nakon potresa u Sisku, Petrinji i Zagrebu</h2>
            <p className="lead">
              Potresi u ožujku i prosincu 2020. teško su oštetili staro zidano graditeljstvo
              u Zagrebu te na Banovini — u Sisku, Petrinji i Glini. Većina tih kuća bila je građena
              prije seizmičkih propisa, sa slabim vapnenim mortom. FRCM je upravo za njih: tanko
              vanjsko ojačanje, kompatibilno sa starim ziđem, kojim se postiže tražena razina obnove.
            </p>
            <ul className="ticklist ticklist--light">
              <li><IconCheck /> <strong>Konstrukcijska obnova</strong> — pojačanje nosive konstrukcije</li>
              <li><IconCheck /> <strong>Samoobnova</strong> — sami vodite obnovu uz novčanu pomoć države</li>
              <li><IconCheck /> Dokumentacija za izradu <strong>ovlaštenog nalaza</strong></li>
              <li><IconCheck /> Suradnja s ovlaštenim inženjerima i nadzorom</li>
            </ul>
            <div className="hero__cta">
              <a className="btn btn--light btn--lg" href={`tel:${site.phonePrimaryE164}`}>
                <IconPhone /> Porazgovarajmo o vašoj kući
              </a>
            </div>
          </div>
          <div className="grid" style={{ gap: 16 }}>
            <div className="card" style={{ padding: 22 }}>
              <div className="icon-badge"><IconClipboard /></div>
              <h3>Što je samoobnova?</h3>
              <p style={{ color: 'var(--c-muted)', margin: 0 }}>
                Model novčane pomoći u kojem sami birate projektanta, izvođača i nadzor, a
                država financira konstrukcijsku obnovu (do 100 %). Isplata je moguća i unaprijed.
                Mi pokrivamo projekt i izvedbu FRCM ojačanja.
              </p>
            </div>
            <div className="card" style={{ padding: 22 }}>
              <div className="icon-badge"><IconBuilding /></div>
              <h3>Za koje objekte?</h3>
              <p style={{ color: 'var(--c-muted)', margin: 0 }}>
                Obiteljske kuće i zgrade označene žutom ili crvenom naljepnicom, stare opečne
                i kamene građevine te povijesne objekte gdje je bitna kompatibilnost i tanak sloj.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRIMJENE */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Primjena</span>
            <h2>Gdje sve ugrađujemo FRCM</h2>
          </div>
          <div className="grid grid-4">
            {applications.map((a) => (
              <article key={a.t} className="card card--hover feature">
                <div className="icon-badge"><IconLayers /></div>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ZAŠTO OTM */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Zašto OTM-Solutions</span>
            <h2>Vrhunski proizvod i stručna ugradnja</h2>
            <p className="lead">
              FRCM nam je specijalnost, a ne usluga sa strane. Projektiranje, izgradnju i
              obnovu nudimo na jednom mjestu — uz kvalitetu, odgovornost i preciznost.
            </p>
          </div>
          <div className="grid grid-3">
            <article className="card feature"><div className="icon-badge"><IconShield /></div><h3>Specijalizirani za FRCM</h3><p>Ojačanje ziđa FRCM sustavom naša je uža struka, a ne povremeni posao.</p></article>
            <article className="card feature"><div className="icon-badge"><IconDoc /></div><h3>Sve na jednom mjestu</h3><p>Projektna dokumentacija, statika, izvedba i završna obrada — jedan pouzdan partner.</p></article>
            <article className="card feature"><div className="icon-badge"><IconPin /></div><h3>Brzo na terenu</h3><p>Pokrivamo Sisak, Petrinju, Glinu te Zagreb i okolicu — brzo izlazimo na uviđaj.</p></article>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      {posts.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '100%', gap: 20, flexWrap: 'wrap' }}>
              <div>
                <span className="eyebrow">Blog</span>
                <h2>Vodiči o FRCM-u i obnovi</h2>
              </div>
              <Link className="btn btn--ghost" href="/blog">Svi članci <IconArrow /></Link>
            </div>
            <div className="grid grid-3">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card card--hover post-card">
                  <img src={p.cover} alt="" className="post-card__cover" loading="lazy" />
                  <div className="post-card__body">
                    <div className="post-card__meta">{p.dateLabel} · {p.readingTime} min čitanja</div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section section--soft">
        <div className="container" style={{ maxWidth: 840 }}>
          <div className="section-head center" style={{ marginInline: 'auto' }}>
            <span className="eyebrow">Česta pitanja</span>
            <h2>FRCM i obnova — što vlasnici najčešće pitaju</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / KONTAKT */}
      <section className="section" id="kontakt">
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow" style={{ color: '#8fb8de' }}>Kontakt</span>
            <h2>Vaša kuća zaslužuje ozbiljno ojačanje</h2>
            <p>
              Pošaljite nam nekoliko fotografija pukotina ili naljepnicu o oštećenju i
              dogovorit ćemo izlazak na teren. Bez obveze — dobit ćete iskren savjet o
              najprikladnijoj razini obnove.
            </p>
            <div className="hero__cta">
              <a className="btn btn--light btn--lg" href={`tel:${site.phonePrimaryE164}`}><IconPhone /> {site.phonePrimary}</a>
              <a className="btn btn--ghost btn--lg" href={`mailto:${site.email}`}><IconMail /> {site.email}</a>
            </div>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
