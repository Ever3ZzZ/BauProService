import Link from "next/link";
import { siteConfig } from "../lib/siteConfig";

export const metadata = {
  title: "Datenschutz",
  description: `Datenschutzhinweise von ${siteConfig.name}.`,
  alternates: {
    canonical: "/datenschutz",
  },
};

function PrivacyCard({ title, children }) {
  return (
    <section className="rounded-[28px] border border-[#e6dbc8] bg-white p-8 shadow-[0_18px_60px_rgba(63,44,10,0.05)]">
      <h2 className="text-2xl font-black text-[#121212]">{title}</h2>
      <div className="mt-4 space-y-3 text-base leading-8 text-[#4f4a41]">
        {children}
      </div>
    </section>
  );
}

export default function DatenschutzPage() {
  return (
    <main className="min-h-screen bg-[#fbf8f2]">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Link
          href="/"
          className="inline-flex rounded-full border border-[#e6dbc8] bg-white px-4 py-2 text-sm font-bold text-[#121212] transition hover:bg-[#f6efe1]"
        >
          Zurück zur Startseite
        </Link>

        <div className="mt-8">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-[#8a7755]">
            Rechtliches
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] text-[#121212] sm:text-5xl">
            Datenschutzerklärung
          </h1>
        </div>

        <div className="mt-10 space-y-6">
          <PrivacyCard title="1. Verantwortlicher">
            <p>{siteConfig.legalName}</p>
            <p>Inhaber: {siteConfig.ownerName}</p>
            <p>{siteConfig.address.streetAddress}</p>
            <p>
              {siteConfig.address.postalCode} {siteConfig.address.addressLocality}
            </p>
            <p>E-Mail: {siteConfig.email}</p>
            <p>Telefon: {siteConfig.phoneDisplay}</p>
          </PrivacyCard>

          <PrivacyCard title="2. Allgemeine Hinweise zur Datenverarbeitung">
            <p>
              Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist.
            </p>
            <p>
              Die Verarbeitung erfolgt nach den gesetzlichen Vorgaben, insbesondere der Datenschutz-Grundverordnung (DSGVO) sowie des Telekommunikation-Digitale-Dienste-Datenschutz-Gesetzes (TDDDG).
            </p>
          </PrivacyCard>

          <PrivacyCard title="3. Hosting und Server-Logfiles">
            <p>
              Diese Website wird über den Hosting-Dienstleister Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA) bereitgestellt. Beim Aufruf dieser Website können durch den Hosting-Provider technisch notwendige Daten in Server-Logfiles verarbeitet werden, zum Beispiel IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite, Referrer, Browsertyp und Betriebssystem.
            </p>
            <p>
              Diese Verarbeitung erfolgt zur technischen Bereitstellung, Stabilität und Sicherheit der Website auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Die Datenübermittlung in die USA stützt sich auf das EU-US Data Privacy Framework sowie auf Standardvertragsklauseln der EU-Kommission im Rahmen eines Auftragsverarbeitungsvertrags (Data Processing Addendum).
            </p>
          </PrivacyCard>

          <PrivacyCard title="4. Kontaktaufnahme per Kontaktformular, Telefon, E-Mail oder WhatsApp">
            <p>
              Wenn Sie uns über das Kontaktformular auf der Website, per Telefon, E-Mail oder WhatsApp kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten (z. B. Name, Telefonnummer, E-Mail-Adresse, Ort des Projekts sowie Ihre Projektbeschreibung) zur Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen.
            </p>
            <p>
              Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
            </p>
            <p>
              Zudem nutzen wir zur internen Weiterleitung von Kontaktformular-Anfragen den Messaging-Dienst Telegram (Telegram FZ-LLC / Telegram Messenger Inc.). Dabei werden Ihre im Formular eingegebenen Kontaktdaten an unsere interne Empfängergruppe übermittelt, auf die ausschließlich autorisierte Personen unseres Betriebs Zugriff haben.
            </p>
            <p>
              Bei einer Kontaktaufnahme über WhatsApp erfolgt die Kommunikation über WhatsApp Ireland Limited beziehungsweise verbundene Unternehmen von Meta. Dabei können personenbezogene Daten auch außerhalb der EU verarbeitet werden.
            </p>
            <p>
              Ihre Daten werden gelöscht, sobald der Zweck der Speicherung entfällt (in der Regel nach abschließender Bearbeitung Ihrer Anfrage), sofern keine gesetzlichen Aufbewahrungspflichten (z. B. handels- oder steuerrechtliche Aufbewahrungsfristen von 6 bis 10 Jahren bei einem Vertragsschluss) entgegenstehen.
            </p>
          </PrivacyCard>

          <PrivacyCard title="5. Cookies und Tracking">
            <p>
              Diese Website verwendet keine einwilligungspflichtigen Analyse- oder Marketing-Cookies und bindet keine externen Tracking-Tools ein.
            </p>
          </PrivacyCard>

          <PrivacyCard title="6. Ihre Rechte">
            <p>
              Sie haben im Rahmen der gesetzlichen Vorschriften insbesondere das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten (Art. 21 DSGVO).
            </p>
            <p>
              Eine erteilte Einwilligung zur Datenverarbeitung können Sie jederzeit mit Wirkung für die Zukunft formlos per E-Mail an {siteConfig.email} widerrufen.
            </p>
            <p>
              Zudem besteht ein Beschwerderecht bei einer zuständigen Datenschutzaufsichtsbehörde (Art. 77 DSGVO). Zuständige Aufsichtsbehörde für Bayern ist das Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.
            </p>
          </PrivacyCard>

          <PrivacyCard title="7. SSL- beziehungsweise TLS-Verschlüsselung">
            <p>
              Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen über das Kontaktformular, eine SSL- beziehungsweise TLS-Verschlüsselung.
            </p>
          </PrivacyCard>

          <PrivacyCard title="8. Stand dieser Datenschutzerklärung">
            <p>Stand: Dezember 2026</p>
          </PrivacyCard>
        </div>
      </div>
    </main>
  );
}