import LegalPage, { Section } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata = { title: 'Terms of Service – Dealo' };

const ul = { paddingLeft: 20, margin: '6px 0' };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms govern your use of {LEGAL.appName}, a marketplace connecting buyers, independent sellers and delivery partners. By creating an
        account or placing an order you accept them.
      </p>

      <Section title="1. Our role">
        <p>
          {LEGAL.appName} provides the platform. Products are sold by independent sellers, and deliveries are made by independent delivery partners.
          We handle payments, order tracking and the delivery hub on their behalf.
        </p>
      </Section>

      <Section title="2. Accounts">
        <ul style={ul}>
          <li>Provide accurate information and keep your password secret.</li>
          <li>Sellers and delivery partners must pass identity verification and be approved before they can trade or deliver.</li>
          <li>We may suspend accounts that break these terms or put others at risk.</li>
        </ul>
      </Section>

      <Section title="3. Buying and payment">
        <ul style={ul}>
          <li>Prices are set by sellers in their chosen currency. Delivery fees are shown at checkout before you pay.</li>
          <li>Payment can be made on delivery or online through Paynow where offered.</li>
          <li>Hub delivery consolidates items from several sellers; instant delivery is collected directly from one seller.</li>
          <li>You will receive a delivery code. Give it to the driver only when you have received your order.</li>
        </ul>
      </Section>

      <Section title="4. Selling">
        <ul style={ul}>
          <li>List only items you are allowed to sell, with honest descriptions and photos.</li>
          <li>Keep stock accurate, and accept, prepare and ship orders promptly.</li>
          <li>{LEGAL.appName} deducts a commission and any delivery contribution from the sale price before paying you.</li>
        </ul>
      </Section>

      <Section title="5. Delivery partners">
        <ul style={ul}>
          <li>Fees are shown before you accept an order and are fixed once you accept.</li>
          <li>Only mark an order delivered after the customer gives you the correct delivery code.</li>
          <li>Earnings are paid weekly by us once confirmed. Fraud, such as false locations or false deliveries, leads to removal and forfeited earnings.</li>
        </ul>
      </Section>

      <Section title="6. Not allowed">
        <ul style={ul}>
          <li>Illegal, counterfeit or dangerous goods.</li>
          <li>Harassment, spam or abusive messages.</li>
          <li>Trying to bypass payment, tamper with the app or access other people&apos;s data.</li>
        </ul>
      </Section>

      <Section title="7. Problems with an order">
        <p>If an order is missing, damaged or not as described, contact us at {LEGAL.email} within 7 days and we will work with the seller and driver to resolve it.</p>
      </Section>

      <Section title="8. Liability">
        <p>
          We work to keep {LEGAL.appName} available and accurate, but it is provided &quot;as is&quot;. To the extent the law allows, we are not liable for
          indirect losses or for the conduct of independent sellers and delivery partners. Nothing in these terms limits rights you have by law.
        </p>
      </Section>

      <Section title="9. Changes and governing law">
        <p>We may update these terms and will change the date above. These terms are governed by the laws of {LEGAL.governingLaw}.</p>
      </Section>

      <Section title="10. Contact">
        <p>{LEGAL.companyName} · {LEGAL.email} · {LEGAL.phone}</p>
      </Section>
    </LegalPage>
  );
}