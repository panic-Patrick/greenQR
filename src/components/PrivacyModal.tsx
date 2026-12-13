import { LegalDialog } from './LegalDialog';

const linkClass = 'underline underline-offset-3 hover:text-foreground';

export const PrivacyModal = () => (
  <LegalDialog triggerKey="footer.privacy" title="Datenschutzerklärung">
    <p className="text-muted-foreground">Stand: Dezember 2026</p>

    <section aria-labelledby="privacy-controller">
      <h3 id="privacy-controller" className="text-sm mb-2">1. Verantwortlicher</h3>
      <p>
        Patrick Kämpf<br />
        Mühlenweg 2<br />
        57399 Kirchhundem<br />
        E-Mail: <a href="mailto:info@kaempf.dev" className={linkClass}>info@kaempf.dev</a>
      </p>
    </section>

    <section aria-labelledby="privacy-qr">
      <h3 id="privacy-qr" className="text-sm mb-2">2. Ihre Eingaben und Dateien</h3>
      <p>
        Die QR-Codes werden vollständig in Ihrem Browser erzeugt. Ihre Eingaben, zum Beispiel WLAN-Passwörter oder Kontaktdaten, und hochgeladene Logos werden nicht an einen Server übertragen und nicht gespeichert. Wenn Sie die Seite schließen oder neu laden, sind sie gelöscht.
      </p>
    </section>

    <section aria-labelledby="privacy-hosting">
      <h3 id="privacy-hosting" className="text-sm mb-2">3. Hosting und Server-Logfiles</h3>
      <p className="mb-4">
        Diese Website wird bei der STRATO GmbH, Otto-Ostrowski-Straße 7, 10249 Berlin, gehostet. Beim Aufruf der Seite verarbeitet STRATO technisch notwendige Zugriffsdaten in Logfiles. Dazu gehören insbesondere IP-Adresse, Datum und Uhrzeit, aufgerufene Datei sowie Angaben zu Browser und Betriebssystem.
      </p>
      <p className="mb-4">
        Das ist nötig, um die Seite auszuliefern und Angriffe zu erkennen und abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt im sicheren und fehlerfreien Betrieb der Website. STRATO speichert die IP-Adressen nach eigenen Angaben dafür höchstens sieben Tage.
      </p>
      <p>
        Mit STRATO besteht ein Vertrag zur Auftragsverarbeitung. Weitere Informationen: <a href="https://www.strato.de/datenschutz/" className={linkClass} target="_blank" rel="noopener noreferrer">Datenschutzerklärung von STRATO</a>
      </p>
    </section>

    <section aria-labelledby="privacy-cookies">
      <h3 id="privacy-cookies" className="text-sm mb-2">4. Cookies, Tracking und externe Dienste</h3>
      <p>
        Diese Website setzt keine Cookies, speichert keine Einstellungen in Ihrem Browser und verwendet keine Analyse- oder Werbedienste. Schriften und Icons liegen auf dem eigenen Server. Beim Aufruf werden keine Inhalte von Dritten geladen.
      </p>
    </section>

    <section aria-labelledby="privacy-contact">
      <h3 id="privacy-contact" className="text-sm mb-2">5. Kontakt per E-Mail</h3>
      <p>
        Wenn Sie eine E-Mail schreiben, werden Ihre Angaben verarbeitet, um die Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in der Beantwortung der Anfrage. Die Nachrichten werden gelöscht, sobald sie nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen.
      </p>
    </section>

    <section aria-labelledby="privacy-rights">
      <h3 id="privacy-rights" className="text-sm mb-2">6. Ihre Rechte</h3>
      <p className="mb-4">
        Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20), soweit die gesetzlichen Voraussetzungen vorliegen. Eine E-Mail an die oben genannte Adresse genügt.
      </p>
      <p className="mb-4">
        <strong>Widerspruchsrecht:</strong> Soweit Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeitet werden, können Sie der Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).
      </p>
      <p>
        Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren. Zuständig ist die <a href="https://www.ldi.nrw.de" className={linkClass} target="_blank" rel="noopener noreferrer">Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen</a>.
      </p>
    </section>
  </LegalDialog>
);
