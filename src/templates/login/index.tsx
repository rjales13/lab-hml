'use client';

import { useCallback, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { loginFormSchema, tLoginFormData } from './form-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { ControlledInput } from '@/components/controlled-input';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { syncUserLocale } from '@/i18n/actions';
import { LanguageSwitcher } from '@/components/language-switcher';
import { authCLient } from '@/lib/auth/auth-client';
import { cn } from '@/lib/utils';

export const LoginTemplate = () => {
  const t = useTranslations('login');
  const tErrors = useTranslations('errors');
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [addAccount, setAddAccount] = useState(false);

  const methods = useForm<
    z.input<typeof loginFormSchema>,
    undefined,
    tLoginFormData
  >({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      isCreateAccount: false,
      name: '',
      email: '',
      password: '',
      repeat_password: '',
    },
  });

  const handleAddAccount = useCallback(() => {
    setAddAccount((value) => !value);
  }, []);

  useEffect(() => {
    methods.setValue('isCreateAccount', addAccount);
    methods.clearErrors();
  }, [addAccount, methods]);

  const handleShowPassword = useCallback((t: number) => {
    if (t === 1) {
      setShowPassword((value) => !value);
    } else if (t === 2) {
      setShowPassword2((value) => !value);
    }
  }, []);

  const handleSubmit = async (data: tLoginFormData) => {
    const { name, email, password } = data;
    try {
      if (!addAccount) {
        if (!email || !password) {
          toast.error(tErrors('invalidLogin'));
          return;
        }
        await authCLient.signIn.email(
          {
            email,
            password,
            callbackURL: '/',
          },
          {
            onError({ error }) {
              throw error;
            },
            async onSuccess() {
              await syncUserLocale();
              toast.success(t('loginSuccess'));
            },
          }
        );
      } else {
        if (!name || !email || !password || !data.repeat_password) {
          toast.error(tErrors('invalidLogin'));
          return;
        }

        await authCLient.signUp.email(
          {
            email,
            name,
            password,
          },
          {
            onError({ error }) {
              throw error;
            },
            onSuccess() {
              handleAddAccount();
              methods.reset();
              toast.success(t('accountCreated'));
            },
          }
        );
      }
    } catch {
      toast.error(tErrors('invalidLogin'));
    }
  };

  return (
    <FormProvider {...methods}>
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>
        <Card className="relative w-full max-w-md overflow-hidden rounded-4xl border border-slate-200/70">
          <div className="relative px-6 pb-2">
            <CardHeader className="mb-4 px-0 text-center">
              <div className="mx-auto flex flex-col gap-4">
                <CardTitle className="flex justify-center">
                  <div className="rounded-2xl border border-white/80 bg-white/90 p-3 shadow-md ring-1 shadow-sky-100/80 ring-sky-100 backdrop-blur-sm">
                    <Image
                      src="/logo.png"
                      alt={t('logoAlt')}
                      width={52}
                      height={52}
                    />
                  </div>
                </CardTitle>
                <div className="mx-auto inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 text-[11px] font-semibold tracking-[0.16em] text-sky-700 uppercase shadow-sm">
                  {t('restrictedArea')}
                </div>
                {!addAccount ? (
                  <div className="space-y-2">
                    <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">
                      {t('welcomeBack')}
                    </CardTitle>
                    <CardDescription className="mx-auto max-w-xs text-sm leading-6 text-slate-500">
                      {t('welcomeBackDescription')}
                    </CardDescription>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">
                      {t('createAccountTitle')}
                    </CardTitle>
                    <CardDescription className="mx-auto max-w-xs text-sm leading-6 text-slate-500">
                      {t('createAccountDescription')}
                    </CardDescription>
                  </div>
                )}
              </div>
            </CardHeader>

            <form
              className="flex flex-col gap-4"
              onSubmit={methods.handleSubmit(handleSubmit)}
            >
              {addAccount && (
                <div className="space-y-2">
                  <ControlledInput
                    name="name"
                    label={t('nameLabel')}
                    placeholder={t('namePlaceholder')}
                    className="h-12 rounded-2xl border-slate-200/80 bg-slate-50/70 px-5 shadow-sm transition focus-visible:ring-sky-100"
                  />
                </div>
              )}
              <div className="space-y-2">
                <ControlledInput
                  name="email"
                  label={t('emailLabel')}
                  placeholder={t('emailPlaceholder')}
                  className="h-12 rounded-2xl border-slate-200/80 bg-slate-50/70 px-5 shadow-sm transition focus-visible:ring-sky-100"
                />
              </div>
              <div className="space-y-2">
                <div className="relative">
                  <ControlledInput
                    name="password"
                    label={t('passwordLabel')}
                    placeholder={t('passwordPlaceholder')}
                    className="h-12 rounded-2xl border-slate-200/80 bg-slate-50/70 px-5 shadow-sm transition focus-visible:ring-sky-100"
                    type={showPassword ? 'text' : 'password'}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute top-8.5 right-1 size-9 cursor-pointer rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    onClick={() => handleShowPassword(1)}
                    aria-label={
                      showPassword ? t('hidePassword') : t('showPassword')
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
                {addAccount && (
                  <div className="relative mt-4">
                    <ControlledInput
                      name="repeat_password"
                      label={t('confirmPasswordLabel')}
                      placeholder={t('confirmPasswordPlaceholder')}
                      className="h-12 rounded-2xl border-slate-200/80 bg-slate-50/70 px-5 shadow-sm transition focus-visible:ring-sky-100"
                      type={showPassword2 ? 'text' : 'password'}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-8.5 right-1 size-9 cursor-pointer rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      onClick={() => handleShowPassword(2)}
                      aria-label={
                        showPassword2 ? t('hidePassword') : t('showPassword')
                      }
                    >
                      {showPassword2 ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </Button>
                  </div>
                )}
                <div
                  className={cn(
                    'flex pt-3 pb-1',
                    !addAccount ? 'justify-between' : 'justify-end'
                  )}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleAddAccount}
                    className="cursor-pointer rounded-2xl text-sm font-medium text-slate-500 transition-colors hover:text-sky-700"
                  >
                    {!addAccount ? t('createNewAccount') : t('haveAccount')}
                  </Button>
                  {!addAccount && (
                    <Button
                      variant="ghost"
                      className="cursor-pointer rounded-2xl text-sm font-medium text-slate-500 transition-colors hover:text-sky-700"
                    >
                      {t('forgotPassword')}
                    </Button>
                  )}
                </div>
              </div>
              <Button
                type="submit"
                className="h-12 w-full cursor-pointer rounded-2xl bg-sky-700 text-white hover:bg-sky-800"
                disabled={methods.formState.isSubmitting}
              >
                {methods.formState.isSubmitting
                  ? !addAccount
                    ? t('submitting')
                    : t('creatingAccount')
                  : !addAccount
                    ? t('submit')
                    : t('createAccount')}
                {!methods.formState.isSubmitting && (
                  <ArrowRight className="size-4" />
                )}
              </Button>
            </form>
          </div>
        </Card>
      </section>
    </FormProvider>
  );
};
