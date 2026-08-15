import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from './Modal';
import { Button } from './Button';
import { FormField } from './FormField';
import { loginSchema, LOGIN_DEFAULT_VALUES } from '../../schemas/loginSchema';
import type { LoginFormValues } from '../../schemas/loginSchema';
import { LOGIN_MODAL_TEXT } from '../../constants/text/loginModal';
import { Mail, Lock } from 'lucide-react';

export interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Optional: switch the user over to the "Book a demo" flow. */
  onRequestDemo?: () => void;
}

export function LoginModal({ isOpen, onClose, onRequestDemo }: LoginModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: LOGIN_DEFAULT_VALUES,
  });

  const handleClose = () => {
    reset(LOGIN_DEFAULT_VALUES);
    onClose();
  };

  const onSubmit = async () => {
    // No auth backend yet — simulate the request round-trip, then close.
    // `handleSubmit` only calls this once the values pass the Zod schema.
    await new Promise(resolve => setTimeout(resolve, 700));
    handleClose();
  };

  const handleDemoClick = () => {
    handleClose();
    onRequestDemo?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={LOGIN_MODAL_TEXT.title}
      subtitle={LOGIN_MODAL_TEXT.subtitle}
      maxWidth="sm"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
        <FormField
          label={LOGIN_MODAL_TEXT.workEmailLabel}
          type="email"
          placeholder={LOGIN_MODAL_TEXT.workEmailPlaceholder}
          icon={<Mail />}
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <FormField
          label={LOGIN_MODAL_TEXT.passwordLabel}
          type="password"
          placeholder={LOGIN_MODAL_TEXT.passwordPlaceholder}
          icon={<Lock />}
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex justify-end">
          <a href="#" className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
            {LOGIN_MODAL_TEXT.forgotPassword}
          </a>
        </div>

        <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isSubmitting}>
          {LOGIN_MODAL_TEXT.submitCta}
        </Button>
      </form>

      <p className="mt-4 text-center text-[11px] text-slate-500 dark:text-slate-400">
        {LOGIN_MODAL_TEXT.noAccount}{' '}
        <button
          type="button"
          onClick={handleDemoClick}
          className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer"
        >
          {LOGIN_MODAL_TEXT.bookDemo}
        </button>
      </p>
    </Modal>
  );
}
