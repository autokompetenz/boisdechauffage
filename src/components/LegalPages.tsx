import { ArrowLeft } from 'lucide-react';
import { BANK_COORDINATES } from '../data/products';

function PageShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Retour à l’accueil
        </a>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-slate-600">{subtitle}</p>}
        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">{children}</div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

export function MentionsLegalesPage() {
  return (
    <PageShell title="Mentions légales / Impressum" subtitle="Informations légales relatives à l’éditeur du site.">
      <Section title="Éditeur">
        <p><strong>Brennholz Schneble GmbH</strong></p>
        <p>In der Lach 6, 66919 Herschberg, Deutschland</p>
        <p>Email : <a className="text-[#164E38] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a></p>
        {BANK_COORDINATES.phone.startsWith('[') ? null : <p>Telefon : {BANK_COORDINATES.phone}</p>}
      </Section>
      <Section title="Représentation / direction">
        <p>Gérants (Geschäftsführer) : Daniel Tobias Schneble, Alexander Schneble</p>
      </Section>
      <Section title="Immatriculation">
        <p>Registre du commerce : Amtsgericht Zweibrücken, HRB 33408</p>
        <p>EUID : DET3403V.HRB33408</p>
        <p>Date de création : 11.09.2025</p>
        <p>Capital social : 25 000,00 EUR</p>
      </Section>
      <Section title="TVA">
        {BANK_COORDINATES.vatNumber.startsWith('[') ? null : <p>USt-IdNr. : {BANK_COORDINATES.vatNumber}</p>}
      </Section>
      <Section title="Objet">
        <p>Vente, production et coupe de bois de chauffage, jardin &amp; aménagement paysager (Verkauf, Herstellung und Einschlag von Brennholz sowie Garten- und Landschaftsbau).</p>
      </Section>
      <Section title="Hébergement">
        <p>[À compléter : nom et adresse de l’hébergeur du site]</p>
      </Section>
      <Section title="Responsabilité">
        <p>Malgré un contrôle attentif du contenu, nous ne pouvons garantir l’exactitude, l’exhaustivité et l’actualité des informations. Les liens externes relèvent de la responsabilité de leurs éditeurs respectifs.</p>
      </Section>
    </PageShell>
  );
}

export function CgvPage() {
  return (
    <PageShell title="Conditions Générales de Vente (CGV)" subtitle="Conditions applicables aux commandes passées sur le site.">
      <Section title="1. Champ d’application">
        <p>Les présentes CGV s’appliquent aux ventes de bois de chauffage et produits associés proposées par Brennholz Schneble GmbH aux particuliers et professionnels.</p>
      </Section>
      <Section title="2. Produits et prix">
        <p>Les produits, essences, dimensions et prix sont indiqués sur le site. Les prix sont exprimés en euros. Les frais de livraison sont indiqués avant validation de commande.</p>
      </Section>
      <Section title="3. Commande">
        <p>La commande est confirmée après validation du formulaire et affichage de la confirmation avec référence de commande. Le client reçoit un email de confirmation.</p>
      </Section>
      <Section title="4. Paiement">
        <p>Paiement par virement bancaire SEPA. La commande est préparée après réception du virement. La référence de commande doit être indiquée dans le libellé du virement.</p>
      </Section>
      <Section title="5. Livraison">
        <p>Livraison palettisée selon zone et accessibilité (camion/hayon/transpalette). Le client doit s’assurer que l’accès permet la livraison. Les délais indiqués sont estimatifs et confirmés lors du traitement.</p>
      </Section>
      <Section title="6. Transfert des risques / réserve de propriété">
        <p>Le transfert des risques s’effectue selon les conditions de livraison convenues. Les marchandises restent la propriété du vendeur jusqu’au paiement intégral.</p>
      </Section>
      <Section title="7. Réclamations">
        <p>Toute anomalie (quantité, qualité, dommage) doit être signalée dans un délai raisonnable après livraison, avec photos et référence de commande, à <a className="text-[#164E38] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a>.</p>
      </Section>
      <Section title="8. Droit applicable / litiges">
        <p>[À compléter selon votre politique : droit applicable, médiation de la consommation, juridiction compétente]. Pour les consommateurs UE, les dispositions impératives de protection du consommateur du pays de résidence peuvent s’appliquer.</p>
      </Section>
    </PageShell>
  );
}

export function ConfidentialitePage() {
  return (
    <PageShell title="Politique de confidentialité (RGPD)" subtitle="Informations sur le traitement des données personnelles.">
      <Section title="Responsable du traitement">
        <p>Brennholz Schneble GmbH, In der Lach 6, 66919 Herschberg, Deutschland — <a className="text-[#164E38] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a>.</p>
      </Section>
      <Section title="Données collectées">
        <p>Lors d’une commande ou d’une demande : nom, email, téléphone, adresse, code postal, ville, informations de livraison, contenu de commande.</p>
      </Section>
      <Section title="Finalités">
        <p>Traitement des commandes, suivi, communication client, facturation, obligations légales, gestion des demandes.</p>
      </Section>
      <Section title="Base légale">
        <p>Exécution du contrat, respect d’obligations légales, intérêt légitime (gestion des demandes), consentement lorsque requis.</p>
      </Section>
      <Section title="Destinataires / sous-traitants">
        <p>Les données peuvent être traitées par nos prestataires techniques (hébergement, base de données, email) strictement pour le fonctionnement du service.</p>
      </Section>
      <Section title="Durée de conservation">
        <p>Les données de commande sont conservées pendant la durée nécessaire à la gestion commerciale et aux obligations légales/comptables.</p>
      </Section>
      <Section title="Vos droits">
        <p>Vous disposez de droits d’accès, rectification, effacement, limitation, opposition et portabilité selon le RGPD. Contact : <a className="text-[#164E38] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a>. Vous pouvez également introduire une réclamation auprès de l’autorité de contrôle compétente.</p>
      </Section>
      <Section title="Cookies / stockage local">
        <p>Le site utilise le stockage local du navigateur (localStorage) pour conserver le panier et certaines préférences. [À compléter si des cookies analytiques/marketing sont ajoutés].</p>
      </Section>
    </PageShell>
  );
}

export function RetractionPage() {
  return (
    <PageShell title="Droit de rétractation" subtitle="Information pour les consommateurs (UE).">
      <Section title="Délai de rétractation">
        <p>Le consommateur dispose en principe d’un délai de 14 jours pour exercer son droit de rétractation, sans avoir à motiver sa décision, sous réserve des exceptions légales applicables.</p>
      </Section>
      <Section title="Exercice du droit">
        <p>Pour exercer ce droit, contactez-nous à : <a className="text-[#164E38] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a> en indiquant votre nom, adresse, référence de commande et la décision de vous rétracter.</p>
      </Section>
      <Section title="Effets de la rétractation">
        <p>En cas de rétractation valide, les paiements reçus seront remboursés selon les règles légales applicables. Les frais de retour peuvent être à la charge du consommateur selon les cas.</p>
      </Section>
      <Section title="Exceptions / remarques">
        <p>[À compléter selon vos produits/services et les conditions légales applicables. Pour certaines marchandises/livraisons spécifiques, des conditions particulières peuvent s’appliquer.]</p>
      </Section>
      <Section title="Contact">
        <p>Brennholz Schneble GmbH, In der Lach 6, 66919 Herschberg, Deutschland — <a className="text-[#164E38] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a></p>
      </Section>
    </PageShell>
  );
}
