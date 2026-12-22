import RegistrationForm from '@/components/RegistrationForm/RegistrationForm';
import css from './RegisterPage.module.css';

export default function RegisterPage() {
  return (
    <main className={css.mainContent}>
      <RegistrationForm />
    </main>
  );
}
