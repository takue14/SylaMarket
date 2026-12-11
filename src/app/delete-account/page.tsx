import LegalPage, { Section } from '@/components/LegalPage';
import DeleteAccountForm from '@/components/DeleteAccountForm';

export const metadata = { title: 'Delete your account – Dealo' };

export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your Dealo account">
      <p>Use this form to ask us to delete your account and the personal data linked to it.</p>

      <Section title="What happens">
        <ul style={{ paddingLeft: 20 }}>
          <li>We contact you to confirm the request really comes from you.</li>
          <li>Within 30 days we delete your profile, saved addresses, wishlist, activity history, messages, notification tokens and identity photos.</li>
          <li>Records we must keep by law, such as completed order and payment records, are kept but no longer linked to your name.</li>
          <li>Sellers and delivery partners: finish any open orders and unpaid earnings first, as these block deletion until settled.</li>
          <li>Deletion cannot be undone.</li>
        </ul>
      </Section>

      <Section title="Request deletion">
        <DeleteAccountForm />
      </Section>
    </LegalPage>
  );
}