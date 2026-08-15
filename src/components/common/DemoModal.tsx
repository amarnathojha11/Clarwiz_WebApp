import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from './Modal';
import { Button } from './Button';
import { Badge } from './Badge';
import { FormField } from './FormField';
import { FormSelect } from './FormSelect';
import {
  demoSchema,
  DEMO_DEFAULT_VALUES,
  TEAM_SIZE_OPTIONS,
  USE_CASE_OPTIONS,
} from '../../schemas/demoSchema';
import type { DemoFormValues } from '../../schemas/demoSchema';
import { DEMO_MODAL_TEXT } from '../../constants/text/demoModal';
import { CheckCircle2, Building2, User, Mail, MessageSquare } from 'lucide-react';

export interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [submittedCompany, setSubmittedCompany] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoSchema),
    defaultValues: DEMO_DEFAULT_VALUES,
  });

  const onSubmit = async (data: DemoFormValues) => {
    // No backend yet — simulate the request round-trip.
    await new Promise(resolve => setTimeout(resolve, 700));
    setSubmittedCompany(data.company);
  };

  const handleClose = () => {
    setSubmittedCompany(null);
    reset(DEMO_DEFAULT_VALUES);
    onClose();
  };

  const isSubmitted = submittedCompany !== null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isSubmitted ? undefined : DEMO_MODAL_TEXT.title}
      subtitle={isSubmitted ? undefined : DEMO_MODAL_TEXT.subtitle}
      maxWidth="md"
    >
      {isSubmitted ? (
        <div className="text-center py-6">
          <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <Badge variant="green" className="mb-2">
            {DEMO_MODAL_TEXT.successBadge}
          </Badge>
          <h4 className="text-xl font-bold text-slate-900 dark:text-white">{DEMO_MODAL_TEXT.successHeading}</h4>
          <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-xs max-w-xs mx-auto">
            {DEMO_MODAL_TEXT.successBodyPrefix}{' '}
            <strong>{submittedCompany || DEMO_MODAL_TEXT.successBodyFallback}</strong>.
          </p>
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-purple-900/30">
            <Button variant="primary" className="w-full" onClick={handleClose}>
              {DEMO_MODAL_TEXT.doneCta}
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
          <FormField
            label={DEMO_MODAL_TEXT.fullNameLabel}
            placeholder={DEMO_MODAL_TEXT.fullNamePlaceholder}
            icon={<User />}
            error={errors.name?.message}
            {...register('name')}
          />

          <FormField
            label={DEMO_MODAL_TEXT.workEmailLabel}
            type="email"
            placeholder={DEMO_MODAL_TEXT.workEmailPlaceholder}
            icon={<Mail />}
            error={errors.email?.message}
            {...register('email')}
          />

          <div className="grid grid-cols-2 gap-3">
            <FormField
              label={DEMO_MODAL_TEXT.companyLabel}
              placeholder={DEMO_MODAL_TEXT.companyPlaceholder}
              icon={<Building2 />}
              error={errors.company?.message}
              {...register('company')}
            />

            <FormSelect
              label={DEMO_MODAL_TEXT.teamSizeLabel}
              options={TEAM_SIZE_OPTIONS}
              error={errors.teamSize?.message}
              {...register('teamSize')}
            />
          </div>

          <FormSelect
            label={DEMO_MODAL_TEXT.useCaseLabel}
            icon={<MessageSquare />}
            options={USE_CASE_OPTIONS}
            error={errors.useCase?.message}
            {...register('useCase')}
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full py-2.5"
              isLoading={isSubmitting}
            >
              {DEMO_MODAL_TEXT.submitCta}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
