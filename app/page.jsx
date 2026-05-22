import { Briefcase, BarChart3, Globe2, GraduationCap, Database, Mail, MapPin, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <div className="text-2xl font-semibold tracking-tight">PAM S.R.L.</div>
            <div className="text-sm text-slate-500">Consulenza aziendale e gestionale</div>
          </div>
          <a href="mailto:pam.srl2019@pec.it" className="hidden sm:inline-flex px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition">
            Contattaci
          </a>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase text-sm tracking-[0.25em] text-slate-300 mb-4">Business consulting</p>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-6">
              Supportiamo imprese ed enti nella crescita, nell’organizzazione e nello sviluppo strategico.
            </h1>
            <p className="text-lg text-slate-200 leading-relaxed mb-8">
              PAM S.R.L. offre servizi di consulenza gestionale, supporto organizzativo, marketing, pianificazione aziendale, formazione e assistenza all’internazionalizzazione.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#servizi" className="px-5 py-3 rounded-full bg-white text-slate-900 font-medium text-center hover:bg-slate-100 transition">Scopri i servizi</a>
              <a href="#contatti" className="px-5 py-3 rounded-full border border-white/40 text-white font-medium text-center hover:bg-white/10 transition">Richiedi informazioni</a>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/15 shadow-2xl">
            <div className="grid grid-cols-2 gap-4">
              {[
                [BarChart3, "Consulenza gestionale"],
                [Briefcase, "Organizzazione aziendale"],
                [Globe2, "Internazionalizzazione"],
                [GraduationCap, "Formazione"],
              ].map(([Icon, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 p-5 border border-white/10">
                  <Icon className="w-7 h-7 mb-4 text-white" />
                  <div className="text-sm font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="chi-siamo" className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Chi siamo</p>
            <h2 className="text-3xl font-semibold">Una struttura orientata al supporto operativo e strategico.</h2>
          </div>
          <div className="lg:col-span-2 text-slate-700 leading-relaxed text-lg">
            PAM S.R.L. è una società di consulenza che affianca aziende, enti pubblici e privati nello sviluppo di progetti organizzativi, gestionali e formativi. L’attività comprende l’elaborazione di dati e documenti, il supporto a procedure amministrative e informatiche, la progettazione di percorsi di formazione e l’assistenza in operazioni aziendali e societarie.
          </div>
        </div>
      </section>

      <section id="servizi" className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Servizi</p>
          <h2 className="text-3xl font-semibold mb-10">Aree di intervento</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              [Briefcase, "Consulenza aziendale", "Supporto in materia di gestione, pianificazione, efficienza, controllo e ristrutturazione aziendale."],
              [BarChart3, "Marketing e sviluppo", "Analisi, piani di marketing, strategie di direzione e sviluppo di progetti aziendali."],
              [Database, "Elaborazione dati", "Elaborazione di dati, testi, documenti e servizi di supporto informatico per imprese e professionisti."],
              [GraduationCap, "Formazione", "Progettazione e gestione di corsi, seminari, stage e percorsi di riqualificazione del personale."],
              [Globe2, "Internazionalizzazione", "Assistenza alle imprese nei programmi di internazionalizzazione e nei rapporti con mercati esteri."],
              [ShieldCheck, "Supporto amministrativo", "Servizi accessori di consulenza gestionale, societaria e manageriale per soggetti pubblici e privati."],
            ].map(([Icon, title, text]) => (
              <div key={title} className="rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition bg-slate-50">
                <Icon className="w-8 h-8 text-slate-800 mb-5" />
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">Un partner per progetti aziendali complessi.</h2>
            <p className="text-slate-200 leading-relaxed">
              Dalla pianificazione alla formazione, PAM S.R.L. lavora per rendere più efficienti processi, strutture e percorsi di crescita delle organizzazioni.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="rounded-2xl bg-white/10 p-5">
              <div className="text-3xl font-semibold">2019</div>
              <div className="text-sm text-slate-300 mt-1">Anno di costituzione</div>
            </div>
            <div className="rounded-2xl bg-white/10 p-5">
              <div className="text-3xl font-semibold">70.20.09</div>
              <div className="text-sm text-slate-300 mt-1">Codice ATECO</div>
            </div>
          </div>
        </div>
      </section>

      <section id="contatti" className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Contatti</p>
              <h2 className="text-3xl font-semibold mb-4">Richiedi informazioni</h2>
              <p className="text-slate-600 leading-relaxed">Per consulenze, collaborazioni o richieste amministrative è possibile contattare la società tramite PEC.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 mt-1 text-slate-600" />
                <div>
                  <div className="font-medium">Sede legale</div>
                  <div className="text-slate-600">Via Lombardia 40, 00187 Roma (RM)</div>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Mail className="w-5 h-5 mt-1 text-slate-600" />
                <div>
                  <div className="font-medium">PEC</div>
                  <a href="mailto:pam.srl2019@pec.it" className="text-slate-600 hover:text-slate-900">pam.srl2019@pec.it</a>
                </div>
              </div>
              <div className="pt-4 text-sm text-slate-500 border-t border-slate-200">
                P. IVA / C.F. 15374241006
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
