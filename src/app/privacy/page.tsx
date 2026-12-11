import LegalPage, { Section } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata = { title: 'Privacy Policy – Dealo' };

const ul = { paddingLeft: 20, margin: '6px 0' };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what information {LEGAL.appName} (&quot;we&quot;, &quot;us&quot;), operated by {LEGAL.companyName}, collects when you
        use our marketplace app and website, why we collect it, and the choices you have. By using {LEGAL.appName} you agree to this policy.
      </p>

      <Section title="1. Information we collect">
        <ul style={ul}>
          <li><strong>Account details:</strong> name, email address or phone number, and a password (stored hashed, never in plain text). If you sign in with Google we receive your name and email from Google.</li>
          <li><strong>Delivery details:</strong> your delivery address, apartment or house number, contact number and the map location you pick, so orders can reach you.</li>
          <li><strong>Location:</strong> your approximate or precise location, from your device or a pin you drop on the map. We use it to show nearby products and to calculate delivery distance. Sellers and delivery partners must set a location to take part.</li>
          <li><strong>Identity verification (sellers and delivery partners):</strong> a photo of your ID and a live selfie, plus a payout number (for example an EcoCash number for sellers). These are used only to verify you and prevent fraud.</li>
          <li><strong>Orders and payments:</strong> items bought, amounts, delivery mode, order status history and payment status. Card and mobile-money payments are handled by our payment provider, Paynow; we do not receive or store your card number or PIN.</li>
          <li><strong>Messages:</strong> chats between buyers and sellers sent through the app.</li>
          <li><strong>Content you create:</strong> product listings and photos, reviews and feedback.</li>
          <li><strong>Activity:</strong> products you view, add to your cart or wishlist, and when you sign in. This powers recommendations and your history page.</li>
          <li><strong>Device information:</strong> a push-notification token if you allow notifications. We also use your IP address to limit abuse; it is converted to a one-way hash before it is stored.</li>
        </ul>
      </Section>

      <Section title="2. How we use it">
        <ul style={ul}>
          <li>To create and secure your account, including one-time codes sent by SMS or email.</li>
          <li>To process orders, arrange delivery and send receipts and delivery codes.</li>
          <li>To pay sellers and delivery partners and to calculate commission and fees.</li>
          <li>To show relevant, nearby products and recommendations.</li>
          <li>To send order, message and price-drop notifications.</li>
          <li>To prevent fraud, enforce our Terms and meet legal obligations.</li>
          <li>To improve the app using the feedback you send us.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </Section>

      <Section title="3. Who we share it with">
        <ul style={ul}>
          <li><strong>Sellers</strong> receive the name, contact and delivery details needed to fulfil your order.</li>
          <li><strong>Delivery partners</strong> see your name, contact, address and exact location only after they accept your order. Before that they see only an order reference and approximate distance.</li>
          <li><strong>Buyers</strong> see a seller&apos;s business name; delivery partners see the seller&apos;s contact and location for instant-delivery pickups.</li>
          <li><strong>Service providers</strong> that process data for us: Paynow (payments), Cloudinary (image storage), MongoDB Atlas (database), Vercel (hosting), our SMS and email delivery providers, Google (sign-in, and maps links opened on request), and OpenStreetMap services (address lookup, map tiles) and a routing service (distance and route calculation). These receive only what they need, such as coordinates or a phone number.</li>
          <li><strong>Authorities</strong> when the law requires it.</li>
        </ul>
      </Section>

      <Section title="4. How long we keep it">
        <ul style={ul}>
          <li>Account and order records: while your account is active, and afterwards as needed for accounting, disputes and legal requirements.</li>
          <li>Activity history: up to 90 days.</li>
          <li>One-time codes: removed within 24 hours; abuse-protection records: within about 7 days.</li>
          <li>Identity photos: while the account is active and for a limited period after closure for fraud prevention, then deleted.</li>
        </ul>
      </Section>

      <Section title="5. Your choices and rights">
        <ul style={ul}>
          <li>You can update your location from your dashboard and turn off notifications in your device settings.</li>
          <li>You can ask to access, correct or delete your data, and you can delete your account at <a style={{ color: 'var(--accent)' }} href="/delete-account">{LEGAL.siteUrl}/delete-account</a>.</li>
          <li>When an account is deleted we remove or anonymise personal data, except records we must keep by law (for example completed transactions).</li>
        </ul>
      </Section>

      <Section title="6. Security">
        <p>
          Data is sent over encrypted connections (HTTPS). Passwords are hashed, access to databases is restricted, and delivery handoff codes are
          hashed. No system is perfectly secure, so please use a strong, unique password.
        </p>
      </Section>

      <Section title="7. Children">
        <p>{LEGAL.appName} is not directed at children under 13, and we do not knowingly collect their information. If you believe a child has given us data, contact us and we will delete it.</p>
      </Section>

      <Section title="8. International use">
        <p>Our providers may process data in other countries. We choose providers that protect data to a reasonable standard.</p>
      </Section>

      <Section title="9. Changes">
        <p>We may update this policy and will change the date above when we do. Significant changes will be announced in the app.</p>
      </Section>

      <Section title="10. Contact us">
        <p>
          {LEGAL.companyName}<br />
          Email: {LEGAL.email}<br />
          Phone: {LEGAL.phone}<br />
          Address: {LEGAL.address}
        </p>
      </Section>
    </LegalPage>
  );
}