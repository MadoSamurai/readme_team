'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { User } from '@/types/user';
import { register, RegisterParams } from '@/lib/api/clientApi';
import { useAuth } from '@/lib/store/authStore';
import css from './RegistrationForm.module.css';

interface RegisterValues {
  username: string;
  email: string;
  password: string;
}

const registerSchema = Yup.object({
  username: Yup.string()
    .trim()
    .min(2, "Ім'я та прізвище мають містити щонайменше 2 символи")
    .max(80, 'Занадто довге значення')
    .required("Ім'я та Прізвище обов'язкові"),
  email: Yup.string()
    .trim()
    .email('Введіть коректну електронну пошту')
    .required("Пошта обов'язкова"),
  password: Yup.string()
    .min(6, 'Пароль має містити щонайменше 6 символів')
    .required("Пароль обов'язковий"),
});

const initialValues: RegisterValues = {
  username: '',
  email: '',
  password: '',
};

export default function RegistrationForm() {
  const setUser = useAuth((state) => state.setUser);
  const router = useRouter();

  async function handleSubmit(
    values: RegisterValues,
    { setSubmitting }: FormikHelpers<RegisterValues>,
  ) {
    try {
      const payload: RegisterParams = {
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password,
      } as RegisterParams;

      const createdUser: User = await register(payload);

      if (createdUser) {
        setUser(createdUser);
        router.push('/profile');
      } else {
        toast.error('Не вдалося зареєструвати акаунт');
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
        'Сталася помилка під час реєстрації';

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={css.wrapper} aria-labelledby="register-title">
      <div className={css.card}>
        <h1 id="register-title" className={css.title}>
          Реєстрація
        </h1>
        <p className={css.subtitle}>Покращуємо своє життя разом!</p>

        <Formik
          initialValues={initialValues}
          validationSchema={registerSchema}
          validateOnBlur={false}
          validateOnChange={false}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors, touched }) => (
            <Form className={css.form} noValidate>
              <div className={css.fieldGroup}>
                <label htmlFor="name" className={css.label}>
                  Ім’я та Прізвище*
                </label>
                <Field
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Ваше ім’я та прізвище"
                  autoComplete="username"
                  disabled={isSubmitting}
                  className={`${css.input} ${
                    touched.username && errors.username ? css.inputError : ''
                  }`}
                />
                <ErrorMessage
                  name="name"
                  component="span"
                  className={css.errorText}
                />
              </div>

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
                  autoComplete="new-password"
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
                    <span>Реєструємо...</span>
                  </>
                ) : (
                  'Зареєструватись'
                )}
              </button>

              <p className={css.footerText}>
                Вже є аккаунт?{' '}
                <Link href="/auth/login" className={css.loginLink}>
                  Авторизуватись
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
}
