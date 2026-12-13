import { LegalDialog } from './LegalDialog';

export const ImprintModal = () => (
  <LegalDialog triggerKey="footer.imprint" title="Impressum">
    <section aria-labelledby="imprint-address">
      <h3 id="imprint-address" className="text-sm mb-2">Angaben gemäß § 5 DDG</h3>
      <p>
        Patrick Kämpf<br />
        Mühlenweg 2<br />
        57399 Kirchhundem
      </p>
    </section>

    <section aria-labelledby="imprint-contact">
      <h3 id="imprint-contact" className="text-sm mb-2">Kontakt</h3>
      <p>E-Mail: <a href="mailto:info@kaempf.dev" className="underline underline-offset-3 hover:text-foreground">info@kaempf.dev</a></p>
    </section>
  </LegalDialog>
);
