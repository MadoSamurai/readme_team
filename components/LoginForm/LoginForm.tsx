'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { User } from '@/types/user';
import { login, RegisterParams } from '@/lib/api/clientApi';
import { useAuth } from '@/lib/store/authStore';
import css from './LoginForm.module.css';

interface LoginValues {
  email: string;
  password: string;
}

const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email('Введіть коректну електронну пошту')
    .required("Пошта обов'язкова"),
  password: Yup.string()
    .min(6, 'Пароль має містити щонайменше 6 символів')
    .required("Пароль обов'язковий"),
});

const initialValues: LoginValues = {
  email: '',
  password: '',
};

export default function LoginForm() {
  const setUser = useAuth((state) => state.setUser);
  const router = useRouter();

  async function handleSubmit(
    values: LoginValues,
    { setSubmitting }: FormikHelpers<LoginValues>,
  ) {
    try {
      const payload: RegisterParams = {
        email: values.email.trim(),
        password: values.password,
      };

      const loginedUser: User = await login(payload);

      if (loginedUser) {
        setUser(loginedUser);
        router.push('/profile');
      } else {
        toast.error('Невірна пошта або пароль');
      }
    } catch (err: unknown) {
      const message =
        (
          err as {
            response?: { data?: { message?: string } };
            message?: string;
          }
        )?.response?.data?.message ||
        (err as { message?: string })?.message ||
        'Сталася помилка під час входу';

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={css.wrapper} aria-labelledby="login-title">
      <div className={css.card}>
        <h1 id="login-title" className={css.title}>
          Вхід
        </h1>
        <p className={css.subtitle}>Раді знову бачити ефективну людину!</p>

        <Formik
          initialValues={initialValues}
          validationSchema={loginSchema}
          validateOnBlur={false}
          validateOnChange={false}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors, touched }) => (
            <Form className={css.form} noValidate>
              <div className={css.fieldGroup}>
                <label htmlFor="email" className={css.label}>
                  Пошта*
                </label>
                <Field
                  id="email"
                  type="email"
                  name="email"
                  placeholder="hello@podorozhnyky.ua"
                  autoComplete="email"
                  disabled={isSubmitting}
                  className={`${css.input} ${
                    touched.email && errors.email ? css.inputError : ''
                  }`}
                />
                <ErrorMessage
                  name="email"
                  component="span"
                  className={css.errorText}
                />
              </div>

              <div className={css.fieldGroup}>
                <label htmlFor="password" className={css.label}>
                  Пароль*
                </label>
                <Field
                  id="password"
                  type="password"
                  name="password"
                  placeholder="•••••••••"
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  className={`${css.input} ${
                    touched.password && errors.password ? css.inputError : ''
                  }`}
                />
                <ErrorMessage
                  name="password"
                  component="span"
                  className={css.errorText}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={css.submitButton}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className={css.loader} aria-hidden="true" />
                    <span>Входимо...</span>
                  </>
                ) : (
                  'Увійти'
                )}
              </button>

              <p className={css.footerText}>
                Немає аккаунту?{' '}
                <Link href="/auth/register" className={css.registerLink}>
                  Зареєструватись
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
}
