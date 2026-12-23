import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Edit3,
  ExternalLink,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCcw,
  ShieldAlert,
  SkipForward,
  Wrench,
  X,
} from 'lucide-react';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';
import {
  ConditionId,
  ConsultationAnswers,
  ConsultationGoalId,
  ConsultationStepId,
  RemoteOptionId,
} from '../types';
import {
  buildConsultationMessage,
  buildConsultationRecommendation,
  buildWhatsAppUrl,
  classifyGoalFromText,
  detectConditionFromText,
  getActiveSteps,
  getNextStep,
  getPreviousStep,
  getStepProgress,
} from '../utils/consultationEngine';

interface ConsultationChatbotProps {
  mode: 'embedded' | 'modal';
  answers: ConsultationAnswers;
  setAnswers: React.Dispatch<React.SetStateAction<ConsultationAnswers>>;
  currentStep: ConsultationStepId;
  setCurrentStep: React.Dispatch<React.SetStateAction<ConsultationStepId>>;
  hasIntroduced: boolean;
  setHasIntroduced: React.Dispatch<React.SetStateAction<boolean>>;
  onRestart: () => void;
  onToggleExpand?: () => void;
  onClose?: () => void;
}

const QUICK_BRANDS = [
  'Xiaomi',
  'Redmi',
  'POCO',
  'Samsung',
  'Realme',
  'OPPO',
  'Vivo',
  'OnePlus',
  'Pixel',
];

function getInitialDraft(step: ConsultationStepId, answers: ConsultationAnswers): string {
  switch (step) {
    case 'goal':
      return answers.goalCustomText;
    case 'name':
      return answers.name;
    case 'device':
      return answers.device;
    case 'androidVersion':
      return answers.androidVersion;
    case 'condition':
      return answers.conditionCustomText;
    case 'issueDetail':
      return answers.issueDetail;
    case 'priorActions':
      return answers.priorActions;
    case 'notes':
      return answers.notes;
    default:
      return '';
  }
}

export const ConsultationChatbot: React.FC<ConsultationChatbotProps> = ({
  mode,
  answers,
  setAnswers,
  currentStep,
  setCurrentStep,
  hasIntroduced,
  setHasIntroduced,
  onRestart,
  onToggleExpand,
  onClose,
}) => {
  const { t } = useLanguage();
  const c = t.chat;
  const isModal = mode === 'modal';

  const titleId = `hkz-chat-title-${mode}`;
  const inputId = `hkz-chat-input-${mode}`;
  const errorId = `hkz-chat-error-${mode}`;
  const previewId = `hkz-chat-preview-${mode}`;

  const [draft, setDraft] = useState<string>(() => getInitialDraft(currentStep, answers));
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [introStage, setIntroStage] = useState<0 | 1 | 2>(() =>
    hasIntroduced || currentStep !== 'goal' ? 2 : 0
  );
  const [showPreview, setShowPreview] = useState<boolean>(false);

  const threadRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const introTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    if (introTimerRef.current !== null) {
      window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
  };

  // Gentle greeting cadence only once per session
  useEffect(() => {
    if (hasIntroduced || currentStep !== 'goal') {
      setIntroStage(2);
      return;
    }
    introTimerRef.current = window.setTimeout(() => {
      setIntroStage(1);
      introTimerRef.current = window.setTimeout(() => {
        setIntroStage(2);
        setHasIntroduced(true);
      }, 280);
    }, 240);

    return () => {
      if (introTimerRef.current !== null) {
        window.clearTimeout(introTimerRef.current);
        introTimerRef.current = null;
      }
    };
  }, [hasIntroduced, currentStep, setHasIntroduced]);

  // Body scroll lock & Escape handler while in expanded modal mode
  useEffect(() => {
    if (!isModal || !onClose) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModal, onClose]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Scroll only the internal conversation thread — never yank the outer page window
  useEffect(() => {
    const el = threadRef.current;
    if (!el) return;
    if (!hasIntroduced && currentStep === 'goal' && !isModal && !isTyping) {
      return;
    }
    const timer = window.setTimeout(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [currentStep, isTyping, introStage, showPreview, isModal, hasIntroduced]);

  // Focus text input gently only in modal mode or after user starts interacting
  useEffect(() => {
    if (isTyping || currentStep === 'summary' || currentStep === 'remoteMethod') return;
    if (currentStep === 'goal' && introStage < 2) return;
    if (!isModal && currentStep === 'goal') return;

    const timer = window.setTimeout(() => {
      if (window.matchMedia('(min-width: 640px)').matches) {
        inputRef.current?.focus({ preventScroll: true });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [isModal, isTyping, currentStep, introStage]);

  const activeSteps = useMemo(() => getActiveSteps(answers), [answers]);
  const completedSteps = useMemo(() => {
    const idx = activeSteps.indexOf(currentStep);
    if (idx <= 0) return [];
    return activeSteps.slice(0, idx);
  }, [activeSteps, currentStep]);

  const progress = useMemo(
    () => getStepProgress(currentStep, answers),
    [currentStep, answers]
  );

  const recommendation = useMemo(
    () => buildConsultationRecommendation(answers, t),
    [answers, t]
  );

  const formattedMessage = useMemo(
    () => buildConsultationMessage(answers, recommendation, t),
    [answers, recommendation, t]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(formattedMessage),
    [formattedMessage]
  );

  const transitionToStep = (nextStep: ConsultationStepId, nextAnswers: ConsultationAnswers) => {
    clearTimers();
    setErrorMsg('');
    setAnswers(nextAnswers);
    setHasIntroduced(true);
    setShowPreview(false);
    setIsTyping(true);

    typingTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setCurrentStep(nextStep);
      setDraft(getInitialDraft(nextStep, nextAnswers));
    }, 300);
  };

  const handleSelectGoal = (goalId: ConsultationGoalId) => {
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      goal: goalId,
      goalCustomText: '',
    };
    transitionToStep(getNextStep('goal', nextAnswers), nextAnswers);
  };

  const handleSubmitGoalText = () => {
    const text = draft.trim();
    if (!text) {
      setErrorMsg(c.requiredValidation);
      return;
    }
    const inferredGoal = classifyGoalFromText(text);
    const detectedCondition = detectConditionFromText(text);
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      goal: inferredGoal,
      goalCustomText: text,
      condition: detectedCondition ?? answers.condition,
      issueDetail: answers.issueDetail || text,
    };
    transitionToStep(getNextStep('goal', nextAnswers), nextAnswers);
  };

  const handleSelectCondition = (conditionId: ConditionId) => {
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      condition: conditionId,
      conditionCustomText: '',
    };
    transitionToStep(getNextStep('condition', nextAnswers), nextAnswers);
  };

  const handleSubmitConditionText = () => {
    const text = draft.trim();
    if (!text) {
      setErrorMsg(c.requiredValidation);
      return;
    }
    const detected = detectConditionFromText(text);
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      condition: detected ?? 'unknown',
      conditionCustomText: text,
    };
    transitionToStep(getNextStep('condition', nextAnswers), nextAnswers);
  };

  const handleSelectRemote = (remoteId: RemoteOptionId) => {
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      remoteMethod: remoteId,
    };
    transitionToStep(getNextStep('remoteMethod', nextAnswers), nextAnswers);
  };

  const handleNextTextStep = () => {
    const val = draft.trim();

    if (currentStep === 'goal') {
      handleSubmitGoalText();
      return;
    }
    if (currentStep === 'condition') {
      handleSubmitConditionText();
      return;
    }
    if (currentStep === 'device') {
      if (!val) {
        setErrorMsg(c.requiredValidation);
        return;
      }
      const nextAnswers = { ...answers, device: val };
      transitionToStep(getNextStep('device', nextAnswers), nextAnswers);
      return;
    }
    if (currentStep === 'issueDetail') {
      if (!val) {
        setErrorMsg(c.requiredValidation);
        return;
      }
      const nextAnswers = { ...answers, issueDetail: val };
      transitionToStep(getNextStep('issueDetail', nextAnswers), nextAnswers);
      return;
    }
    if (currentStep === 'name') {
      const nextAnswers = { ...answers, name: val };
      transitionToStep(getNextStep('name', nextAnswers), nextAnswers);
      return;
    }
    if (currentStep === 'androidVersion') {
      const nextAnswers = { ...answers, androidVersion: val };
      transitionToStep(getNextStep('androidVersion', nextAnswers), nextAnswers);
      return;
    }
    if (currentStep === 'priorActions') {
      const nextAnswers = { ...answers, priorActions: val };
      transitionToStep(getNextStep('priorActions', nextAnswers), nextAnswers);
      return;
    }
    if (currentStep === 'notes') {
      const nextAnswers = { ...answers, notes: val };
      transitionToStep(getNextStep('notes', nextAnswers), nextAnswers);
    }
  };

  const handleSkipOptional = () => {
    if (currentStep === 'name') {
      const nextAnswers = { ...answers, name: '' };
      transitionToStep(getNextStep('name', nextAnswers), nextAnswers);
    } else if (currentStep === 'androidVersion') {
      const nextAnswers = { ...answers, androidVersion: '' };
      transitionToStep(getNextStep('androidVersion', nextAnswers), nextAnswers);
    } else if (currentStep === 'priorActions') {
      const nextAnswers = { ...answers, priorActions: '' };
      transitionToStep(getNextStep('priorActions', nextAnswers), nextAnswers);
    } else if (currentStep === 'notes') {
      const nextAnswers = { ...answers, notes: '' };
      transitionToStep(getNextStep('notes', nextAnswers), nextAnswers);
    }
  };

  const handleJumpBackToStep = (targetStep: ConsultationStepId) => {
    clearTimers();
    setIsTyping(false);
    setErrorMsg('');
    setShowPreview(false);
    setCurrentStep(targetStep);
    setDraft(getInitialDraft(targetStep, answers));
  };

  const handleBack = () => {
    const prev = getPreviousStep(currentStep, answers);
    if (prev) handleJumpBackToStep(prev);
  };

  const handleRestart = () => {
    clearTimers();
    setDraft('');
    setErrorMsg('');
    setIsTyping(false);
    setShowPreview(false);
    setIntroStage(2);
    onRestart();
    setHasIntroduced(true);
  };

  const getBotPromptText = (step: ConsultationStepId): string => {
    if (step === 'issueDetail') {
      return c.prompts.issueDetail[answers.goal ?? 'consult'];
    }
    return c.prompts[step];
  };

  const getUserBubbleText = (step: ConsultationStepId): string => {
    switch (step) {
      case 'goal':
        if (answers.goalCustomText.trim()) return answers.goalCustomText.trim();
        return answers.goal ? c.goalLabels[answers.goal] : c.skippedValue;
      case 'name':
        return answers.name.trim() || c.skippedValue;
      case 'device':
        return answers.device.trim() || '-';
      case 'androidVersion':
        return answers.androidVersion.trim() || c.skippedValue;
      case 'condition':
        if (answers.conditionCustomText.trim()) return answers.conditionCustomText.trim();
        return answers.condition ? c.conditionLabels[answers.condition] : c.skippedValue;
      case 'issueDetail':
        return answers.issueDetail.trim() || '-';
      case 'priorActions':
        return answers.priorActions.trim() || c.skippedValue;
      case 'remoteMethod':
        return answers.remoteMethod ? c.remoteLabels[answers.remoteMethod] : '-';
      case 'notes':
        return answers.notes.trim() || c.skippedValue;
      default:
        return '';
    }
  };

  const getBotAckText = (step: ConsultationStepId): string | null => {
    switch (step) {
      case 'goal':
        return answers.goal ? c.acks.goal[answers.goal] : c.acks.goal.consult;
      case 'name':
        return answers.name.trim()
          ? formatTemplate(c.acks.nameWithVal, { name: answers.name.trim() })
          : c.acks.nameSkipped;
      case 'device':
        return answers.device.trim()
          ? formatTemplate(c.acks.device, { device: answers.device.trim() })
          : null;
      case 'androidVersion':
        return answers.androidVersion.trim()
          ? formatTemplate(c.acks.androidWithVal, { value: answers.androidVersion.trim() })
          : c.acks.androidSkipped;
      case 'condition':
        if (
          answers.conditionCustomText.trim() &&
          (!answers.condition || answers.condition === 'unknown')
        ) {
          return c.acks.conditionCustom;
        }
        return answers.condition ? c.acks.condition[answers.condition] : null;
      case 'issueDetail':
        return c.acks.issueDetail;
      case 'priorActions':
        return answers.priorActions.trim()
          ? c.acks.priorActionsWithVal
          : c.acks.priorActionsSkipped;
      case 'remoteMethod':
        return answers.remoteMethod ? c.acks.remoteMethod[answers.remoteMethod] : null;
      case 'notes':
        return answers.notes.trim() ? c.acks.notesWithVal : c.acks.notesSkipped;
      default:
        return null;
    }
  };

  const handleInputKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleNextTextStep();
    }
  };

  const appendChip = (chip: string) => {
    setErrorMsg('');
    if (!draft.trim()) {
      setDraft(chip);
    } else if (!draft.toLowerCase().includes(chip.toLowerCase())) {
      setDraft(`${draft.trim()} — ${chip}`);
    }
  };

  const activeGoalKey: ConsultationGoalId = answers.goal ?? 'consult';
  const prevStepAvailable = getPreviousStep(currentStep, answers) !== null;
  const direction = c.directions[recommendation.directionKey];
  const inputDisabled = isTyping || (currentStep === 'goal' && introStage < 2);

  const workbenchContent = (
    <div
      className={
        isModal
          ? 'anim-dialog flex h-[100dvh] w-full flex-col overflow-hidden bg-[var(--color-surface)] sm:h-[min(88vh,780px)] sm:max-w-[760px] sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border)] sm:shadow-[var(--shadow-lg)]'
          : 'lab-workbench-frame flex h-[600px] max-h-[82svh] w-full flex-col overflow-hidden lg:h-[640px]'
      }
    >
      {/* Instrument Header */}
      <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[var(--color-accent)]/20 bg-[var(--color-surface-tint)] text-[var(--color-accent)]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              id={titleId}
              className="truncate font-sans text-sm font-bold tracking-[-0.01em] text-[var(--color-ink)]"
            >
              {c.assistantName}
            </h2>
            <p className="truncate text-[11.5px] font-medium text-[var(--color-ink-muted)]">
              {c.assistantSubtitle}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {prevStepAvailable && (
            <button
              type="button"
              onClick={handleBack}
              className="lab-btn-ghost h-11 min-w-[44px] px-2.5 sm:h-9 sm:min-w-0"
              aria-label={c.back}
              title={c.back}
            >
              <ArrowLeft className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{c.back}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleRestart}
            className="lab-btn-ghost h-11 min-w-[44px] px-2.5 sm:h-9 sm:min-w-0"
            aria-label={c.restart}
            title={c.restart}
          >
            <RotateCcw className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{c.restart}</span>
          </button>

          {!isModal && onToggleExpand && (
            <button
              type="button"
              onClick={onToggleExpand}
              className="lab-btn-ghost h-11 w-11 sm:h-9 sm:w-9"
              aria-label={t.ui.expandAssistant}
              title={t.ui.expandAssistant}
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {isModal && onClose && (
            <>
              <button
                type="button"
                onClick={onClose}
                className="lab-btn-ghost hidden h-9 w-9 sm:inline-flex"
                aria-label={t.ui.collapseAssistant}
                title={t.ui.collapseAssistant}
              >
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="lab-btn-ghost h-11 w-11 sm:h-9 sm:w-9"
                aria-label={c.close}
                title={c.close}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Progress Readout */}
      <div className="shrink-0 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-4 pt-2.5 pb-2.5 sm:px-6">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11.5px] font-medium text-[var(--color-ink-muted)]">
          <span className="tabular-nums">
            {currentStep === 'summary'
              ? c.summary.heading
              : formatTemplate(c.stepLabel, {
                  current: progress.current,
                  total: progress.total,
                })}
          </span>
          <span className="font-mono font-semibold tabular-nums text-[var(--color-accent)]">
            {progress.percent}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label={t.ui.progressLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress.percent}
          className="lab-progress-track rounded-full"
        >
          <div
            className="lab-progress-bar rounded-full"
            style={{ transform: `scaleX(${progress.percent / 100})` }}
          />
        </div>
      </div>

      {/* Scrollable Conversation Thread */}
      <div
        ref={threadRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className="flex-1 space-y-4 overflow-y-auto bg-[var(--color-surface)] px-4 py-5 sm:px-6"
      >
        {/* Opening Greeting */}
        <div className="anim-message flex max-w-[90%] flex-col items-start gap-2 sm:max-w-[82%]">
          <div className="rounded-2xl rounded-tl-[4px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-recessed)] px-4 py-3 text-[14px] leading-[1.6] text-[var(--color-ink)]">
            {c.greeting1}
          </div>
          {introStage >= 1 && (
            <div className="anim-message rounded-2xl rounded-tl-[4px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-recessed)] px-4 py-3 text-[14px] leading-[1.6] text-[var(--color-ink)]">
              {c.greeting2}
            </div>
          )}
        </div>

        {/* Answered Step History */}
        {completedSteps.map((stepId) => {
          const ack = getBotAckText(stepId);
          return (
            <React.Fragment key={stepId}>
              <div className="flex max-w-[90%] flex-col items-start sm:max-w-[82%]">
                <div className="rounded-2xl rounded-tl-[4px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-recessed)] px-4 py-3 text-[14px] leading-[1.6] text-[var(--color-ink)]">
                  {getBotPromptText(stepId)}
                </div>
              </div>

              <div className="ml-auto flex max-w-[88%] flex-col items-end gap-1 sm:max-w-[80%]">
                <div className="rounded-2xl rounded-tr-[4px] bg-[var(--color-cta)] px-4 py-2.5 text-[14px] leading-[1.55] text-white">
                  {getUserBubbleText(stepId)}
                </div>
                <button
                  type="button"
                  onClick={() => handleJumpBackToStep(stepId)}
                  className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] px-2 text-[11.5px] font-medium text-[var(--color-ink-muted)] transition-colors duration-150 hover:bg-[var(--color-surface-recessed)] hover:text-[var(--color-accent)]"
                >
                  <Edit3 className="h-3 w-3" aria-hidden="true" />
                  <span>{c.edit}</span>
                </button>
              </div>

              {ack && (
                <div className="flex max-w-[90%] flex-col items-start sm:max-w-[82%]">
                  <div className="rounded-2xl rounded-tl-[4px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-recessed)] px-4 py-3 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {ack}
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Typing Indicator */}
        {(isTyping || (currentStep === 'goal' && introStage < 2)) && (
          <div
            role="status"
            className="anim-message flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-[4px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-recessed)] px-4 py-3"
          >
            <span className="sr-only">{t.ui.typingStatus}</span>
            <span
              aria-hidden="true"
              className="anim-dot h-1.5 w-1.5 rounded-full bg-[var(--color-ink-muted)]"
            />
            <span
              aria-hidden="true"
              className="anim-dot anim-dot-2 h-1.5 w-1.5 rounded-full bg-[var(--color-ink-muted)]"
            />
            <span
              aria-hidden="true"
              className="anim-dot anim-dot-3 h-1.5 w-1.5 rounded-full bg-[var(--color-ink-muted)]"
            />
          </div>
        )}

        {/* Active Step Prompt & Interactive Controls */}
        {!isTyping && !(currentStep === 'goal' && introStage < 2) && (
          <div className="anim-message flex w-full flex-col items-start gap-3">
            <div className="max-w-[92%] rounded-2xl rounded-tl-[4px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-recessed)] px-4 py-3 text-[14px] font-medium leading-[1.6] text-[var(--color-ink)] sm:max-w-[84%]">
              {getBotPromptText(currentStep)}
            </div>

            {/* Goal Step Options */}
            {currentStep === 'goal' && (
              <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
                {c.goalOptions.map((option) => {
                  const isSelected = answers.goal === option.id && !answers.goalCustomText;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectGoal(option.id)}
                      className={`lab-option-card min-h-[60px] px-4 py-3 ${
                        isSelected ? 'lab-option-card-active' : ''
                      }`}
                    >
                      <p className="text-[13.5px] font-bold leading-snug text-[var(--color-ink)]">
                        {option.label}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[var(--color-ink-muted)]">
                        {option.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Condition Step Chips */}
            {currentStep === 'condition' && (
              <div className="flex w-full flex-wrap gap-2">
                {c.conditionOptions.map((option) => {
                  const isSelected =
                    answers.condition === option.id && !answers.conditionCustomText;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectCondition(option.id)}
                      className={`lab-chip min-h-[42px] px-3.5 sm:min-h-[38px] ${
                        isSelected ? 'lab-chip-active' : ''
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Device Quick-Fill Brand Chips */}
            {currentStep === 'device' && (
              <div className="flex w-full flex-wrap gap-1.5">
                {QUICK_BRANDS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      setDraft((prev) =>
                        prev.toLowerCase().startsWith(brand.toLowerCase()) ? prev : `${brand} `
                      );
                      inputRef.current?.focus();
                    }}
                    className="lab-chip min-h-[40px] px-3 sm:min-h-[34px]"
                  >
                    {brand}
                  </button>
                ))}
              </div>
            )}

            {/* Issue Detail Chips */}
            {currentStep === 'issueDetail' && (
              <div className="flex w-full flex-wrap gap-2">
                {c.detailChips[activeGoalKey].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => appendChip(chip)}
                    className="lab-chip min-h-[40px] px-3 sm:min-h-[36px]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Prior Actions Chips */}
            {currentStep === 'priorActions' && (
              <div className="flex w-full flex-wrap gap-2">
                {c.priorActionChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => appendChip(chip)}
                    className="lab-chip min-h-[40px] px-3 sm:min-h-[36px]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Remote Method Options */}
            {currentStep === 'remoteMethod' && (
              <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
                {c.remoteOptions.map((option) => {
                  const isSelected = answers.remoteMethod === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectRemote(option.id)}
                      className={`lab-option-card min-h-[60px] px-4 py-3 ${
                        isSelected ? 'lab-option-card-active' : ''
                      }`}
                    >
                      <p className="text-[13.5px] font-bold leading-snug text-[var(--color-ink)]">
                        {option.label}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[var(--color-ink-muted)]">
                        {option.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Consultation Summary Sheet (WhatsApp-only handoff) */}
            {currentStep === 'summary' && (
              <div className="mt-1 w-full space-y-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 sm:p-6">
                <div className="space-y-1">
                  <h3 className="text-base font-bold tracking-[-0.01em] text-[var(--color-ink)] sm:text-lg">
                    {c.summary.heading}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                    {c.summary.subtitle}
                  </p>
                </div>

                {/* Recommendation & Estimate */}
                <div className="space-y-3 border-b border-[var(--color-border)] pb-4">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--color-ink-subtle)]">
                      {c.summary.directionLabel}
                    </p>
                    <p className="text-[15px] font-bold text-[var(--color-ink)]">
                      {direction.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)] sm:text-[13.5px]">
                      {direction.explanation}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      {direction.nextNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-3">
                    <span className="text-xs font-medium text-[var(--color-ink-secondary)] sm:text-sm">
                      {c.summary.estimateLabel}
                    </span>
                    <span
                      className={`font-mono text-lg font-semibold tabular-nums sm:text-xl ${
                        recommendation.isFreeDiagnosis
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-ink)]'
                      }`}
                    >
                      {recommendation.calculation.totalLabel}
                    </span>
                  </div>

                  {/* Mandatory Price Estimation Warning */}
                  <div
                    role="note"
                    className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] p-3.5 text-xs leading-relaxed text-[var(--color-warning-ink)]"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p className="font-medium">{c.priceWarning}</p>
                  </div>
                </div>

                {/* Collected Details */}
                <dl className="divide-y divide-[var(--color-border-subtle)] text-xs sm:text-[13px]">
                  {answers.name.trim() && (
                    <SummaryRow
                      label={c.summary.nameLabel}
                      value={answers.name.trim()}
                      editLabel={c.edit}
                      onEdit={() => handleJumpBackToStep('name')}
                    />
                  )}
                  <SummaryRow
                    label={c.summary.deviceLabel}
                    value={answers.device.trim() || '-'}
                    editLabel={c.edit}
                    onEdit={() => handleJumpBackToStep('device')}
                  />
                  {answers.androidVersion.trim() && (
                    <SummaryRow
                      label={c.summary.androidLabel}
                      value={answers.androidVersion.trim()}
                      editLabel={c.edit}
                      onEdit={() => handleJumpBackToStep('androidVersion')}
                    />
                  )}
                  <SummaryRow
                    label={c.summary.goalLabel}
                    value={answers.goal ? c.goalLabels[answers.goal] : c.goalLabels.consult}
                    editLabel={c.edit}
                    onEdit={() => handleJumpBackToStep('goal')}
                  />
                  {activeSteps.includes('condition') &&
                    (answers.condition || answers.conditionCustomText.trim()) && (
                      <SummaryRow
                        label={c.summary.conditionLabel}
                        value={
                          answers.condition
                            ? c.conditionLabels[answers.condition]
                            : answers.conditionCustomText.trim()
                        }
                        editLabel={c.edit}
                        onEdit={() => handleJumpBackToStep('condition')}
                      />
                    )}
                  {answers.issueDetail.trim() && (
                    <SummaryRow
                      label={c.summary.issueLabel}
                      value={answers.issueDetail.trim()}
                      editLabel={c.edit}
                      onEdit={() => handleJumpBackToStep('issueDetail')}
                    />
                  )}
                  {activeSteps.includes('priorActions') && answers.priorActions.trim() && (
                    <SummaryRow
                      label={c.summary.priorActionsLabel}
                      value={answers.priorActions.trim()}
                      editLabel={c.edit}
                      onEdit={() => handleJumpBackToStep('priorActions')}
                    />
                  )}
                  {answers.remoteMethod && (
                    <SummaryRow
                      label={c.summary.remoteLabel}
                      value={c.remoteLabels[answers.remoteMethod]}
                      editLabel={c.edit}
                      onEdit={() => handleJumpBackToStep('remoteMethod')}
                    />
                  )}
                  {answers.notes.trim() && (
                    <SummaryRow
                      label={c.summary.notesLabel}
                      value={answers.notes.trim()}
                      editLabel={c.edit}
                      onEdit={() => handleJumpBackToStep('notes')}
                    />
                  )}
                </dl>

                {/* Primary WhatsApp Handoff */}
                <div className="space-y-3 border-t border-[var(--color-border)] pt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lab-btn-accent h-12 w-full px-5"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{c.summary.sendWhatsApp}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden="true" />
                  </a>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      aria-expanded={showPreview}
                      aria-controls={previewId}
                      onClick={() => setShowPreview((prev) => !prev)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center font-medium text-[var(--color-ink-secondary)] underline decoration-[var(--color-border-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)]"
                    >
                      {showPreview
                        ? c.summary.previewToggleHide
                        : c.summary.previewToggleShow}
                    </button>

                    <button
                      type="button"
                      onClick={handleRestart}
                      className="lab-btn-ghost min-h-[36px] px-2"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{c.summary.restartBtn}</span>
                    </button>
                  </div>

                  {showPreview && (
                    <pre
                      id={previewId}
                      className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 font-mono text-[11.5px] leading-relaxed text-[var(--color-ink-secondary)]"
                    >
                      {formattedMessage}
                    </pre>
                  )}

                  <p className="pt-1 text-[11.5px] leading-relaxed text-[var(--color-ink-muted)]">
                    {c.summary.localNotice}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Composer Footer */}
      {currentStep !== 'summary' && currentStep !== 'remoteMethod' && (
        <footer className="shrink-0 space-y-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 sm:px-6">
          {errorMsg && (
            <p
              id={errorId}
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-error-ink)]"
            >
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </p>
          )}

          <div className="flex items-end gap-2">
            <label htmlFor={inputId} className="sr-only">
              {getBotPromptText(currentStep)}
            </label>

            {currentStep === 'issueDetail' || currentStep === 'notes' ? (
              <textarea
                id={inputId}
                ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                rows={2}
                value={draft}
                aria-invalid={Boolean(errorMsg)}
                aria-describedby={errorMsg ? errorId : undefined}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  currentStep === 'notes' ? c.notesPlaceholder : c.issuePlaceholder
                }
                disabled={isTyping}
                className="lab-input flex-1 resize-none"
              />
            ) : (
              <input
                id={inputId}
                ref={inputRef as React.RefObject<HTMLInputElement>}
                type="text"
                value={draft}
                aria-invalid={Boolean(errorMsg)}
                aria-describedby={errorMsg ? errorId : undefined}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  currentStep === 'goal'
                    ? c.goalPlaceholder
                    : currentStep === 'name'
                      ? c.namePlaceholder
                      : currentStep === 'device'
                        ? c.devicePlaceholder
                        : currentStep === 'androidVersion'
                          ? c.androidPlaceholder
                          : currentStep === 'condition'
                            ? c.conditionPlaceholder
                            : c.priorActionsPlaceholder
                }
                disabled={inputDisabled}
                className="lab-input h-11 flex-1"
              />
            )}

            {(currentStep === 'name' ||
              currentStep === 'androidVersion' ||
              currentStep === 'priorActions' ||
              currentStep === 'notes') && (
              <button
                type="button"
                onClick={handleSkipOptional}
                disabled={isTyping}
                aria-label={c.skip}
                title={c.skip}
                className="lab-btn-secondary h-11 min-w-[44px] px-3 text-xs"
              >
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{c.skip}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleNextTextStep}
              disabled={inputDisabled}
              className="lab-btn-primary h-11 px-4"
            >
              <span>{c.next}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {currentStep === 'notes' && (
            <p className="flex items-start gap-1.5 text-[11.5px] leading-relaxed text-[var(--color-ink-muted)]">
              <ShieldAlert
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <span>{c.privacyNote}</span>
            </p>
          )}
        </footer>
      )}
    </div>
  );

  if (isModal) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--color-backdrop)] backdrop-blur-[2px] sm:items-center sm:p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget && onClose) {
            onClose();
          }
        }}
      >
        {workbenchContent}
      </div>
    );
  }

  return (
    <section id="assistant-workbench" aria-labelledby={titleId} className="w-full">
      {workbenchContent}
    </section>
  );
};

interface SummaryRowProps {
  label: string;
  value: string;
  editLabel: string;
  onEdit: () => void;
}

const SummaryRow: React.FC<SummaryRowProps> = ({ label, value, editLabel, onEdit }) => (
  <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-0.5 py-2.5 sm:grid-cols-[136px_1fr_auto] sm:gap-x-4">
    <dt className="font-medium text-[var(--color-ink-muted)]">{label}</dt>
    <dd className="col-span-2 order-3 min-w-0 break-words font-medium text-[var(--color-ink)] sm:col-span-1 sm:order-2 sm:text-right">
      {value}
    </dd>
    <button
      type="button"
      onClick={onEdit}
      aria-label={`${editLabel} ${label}`}
      className="order-2 inline-flex min-h-[32px] shrink-0 cursor-pointer items-center justify-self-end rounded-[var(--radius-sm)] px-2 text-[11.5px] font-semibold text-[var(--color-accent)] transition-colors duration-150 hover:bg-[var(--color-surface-tint)] hover:text-[var(--color-accent-hover)] sm:order-3"
    >
      {editLabel}
    </button>
  </div>
);

export default ConsultationChatbot;
