'use client';
import { observer } from 'mobx-react-lite';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Card } from '@/src/components/Card';
import { useQuizStore } from '@/src/stores/rootStores';

const schema = Yup.object({
  email: Yup.string().email('Invalid email format').required('Email is required'),
});

export const EmailStep = observer(() => {
  const quiz = useQuizStore();
  const { setEmail, setStep, email } = quiz;

  return (
    <Card>
      <h2 className="text-2xl font-semibold text-grey-900 mb-4">Enter your email</h2>
      <p className="text-body-2 text-grey-600 mb-6">We will show you a summary of your answers.</p>

      <Formik
        initialValues={{ email }}
        validationSchema={schema}
        onSubmit={({ email }) => {
          setEmail(email);
          setStep('result');
        }}
        enableReinitialize
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div>
              <label className="text-subtitle-2 text-grey-800 mb-1 block" htmlFor="email">
                Email
              </label>
              <Field
                id="email"
                name="email"
                type="email"
                className="w-full rounded-lg border border-grey-300 px-3 py-2 text-body-2 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400"
                placeholder="you@example.com"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-caption text-red-500 mt-1"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
            >
              Continue
            </button>
          </Form>
        )}
      </Formik>
    </Card>
  );
});
