import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldAlert,
  SkipForward,
  Wrench,
  X,
} from 'lucide-react';
import { CONTACT } from '../data/services';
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
  copyTextToClipboard,
  detectConditionFromText,
  getActiveSteps,
  getNextStep,
  getPreviousStep,
  getStepProgress,
  INITIAL_CONSULTATION_ANSWERS,
} from '../utils/consultationEngine';

interface ConsultationChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (message: string, variant?: 'success' | 'error') => void;
}

const QUICK_BRANDS = ['Xiaomi', 'Redmi', 'POCO', 'Samsung', 'Realme', 'OPPO', 'Vivo', 'OnePlus', 'Pixel'];

export const ConsultationChatbot: React.FC<ConsultationChatbotProps> = ({
  isOpen,
  onClose,
  onNotify,
}) => {
  const { t } = useLanguage();
  const c = t.chat;

  const [answers, setAnswers] = useState<ConsultationAnswers>(INITIAL_CONSULTATION_ANSWERS);
  const [currentStep, setCurrentStep] = useState<ConsultationStepId>('goal');
  const [draft, setDraft] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [introStage, setIntroStage] = useState<0 | 1 | 2>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [showPreview, setShowPreview] = useState<boolean>(false);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const introTimerRef = useRef<number | null>(null);
  const wasOpenRef = useRef<boolean>(false);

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

  // Gentle greeting cadence on first open
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      if (currentStep === 'goal' && introStage === 0) {
        introTimerRef.current = window.setTimeout(() => {
          setIntroStage(1);
          introTimerRef.current = window.setTimeout(() => {
            setIntroStage(2);
          }, 320);
        }, 280);
      } else {
        setIntroStage(2);
      }
    }
    if (!isOpen) {
      wasOpenRef.current = false;
    }
  }, [isOpen, currentStep, introStage]);

  // Body scroll lock & Escape handler while open
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Auto-scroll smoothly when messages or typing state changes
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen, currentStep, isTyping, introStage, showPreview]);

  // Keep draft synchronized when jumping to a step to edit
  const syncDraftForStep = (step: ConsultationStepId, nextAnswers: ConsultationAnswers) => {
    switch (step) {
      case 'goal':
        setDraft(nextAnswers.goalCustomText);
        break;
      case 'name':
        setDraft(nextAnswers.name);
        break;
      case 'device':
        setDraft(nextAnswers.device);
        break;
      case 'androidVersion':
        setDraft(nextAnswers.androidVersion);
        break;
      case 'condition':
        setDraft(nextAnswers.conditionCustomText);
        break;
      case 'issueDetail':
        setDraft(nextAnswers.issueDetail);
        break;
      case 'priorActions':
        setDraft(nextAnswers.priorActions);
        break;
      case 'notes':
        setDraft(nextAnswers.notes);
        break;
      default:
        setDraft('');
    }
  };

  // Focus text input gently after typing indicator settles
  useEffect(() => {
    if (!isOpen || isTyping || currentStep === 'summary' || currentStep === 'remoteMethod') return;
    if (currentStep === 'goal' && introStage < 2) return;
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(min-width: 640px)').matches) {
        inputRef.current?.focus({ preventScroll: true });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [isOpen, isTyping, currentStep, introStage]);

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
    setShowPreview(false);
    setCopied(false);
    setIsTyping(true);

    typingTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setCurrentStep(nextStep);
      syncDraftForStep(nextStep, nextAnswers);
    }, 340);
  };

  const handleSelectGoal = (goalId: ConsultationGoalId) => {
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      goal: goalId,
      goalCustomText: '',
    };
    const nextStep = getNextStep('goal', nextAnswers);
    transitionToStep(nextStep, nextAnswers);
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
    const nextStep = getNextStep('goal', nextAnswers);
    transitionToStep(nextStep, nextAnswers);
  };

  const handleSelectCondition = (conditionId: ConditionId) => {
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      condition: conditionId,
      conditionCustomText: '',
    };
    const nextStep = getNextStep('condition', nextAnswers);
    transitionToStep(nextStep, nextAnswers);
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
    const nextStep = getNextStep('condition', nextAnswers);
    transitionToStep(nextStep, nextAnswers);
  };

  const handleSelectRemote = (remoteId: RemoteOptionId) => {
    const nextAnswers: ConsultationAnswers = {
      ...answers,
      remoteMethod: remoteId,
    };
    const nextStep = getNextStep('remoteMethod', nextAnswers);
    transitionToStep(nextStep, nextAnswers);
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
    syncDraftForStep(targetStep, answers);
  };

  const handleBack = () => {
    const prev = getPreviousStep(currentStep, answers);
    if (prev) {
      handleJumpBackToStep(prev);
    }
  };

  const handleRestart = () => {
    clearTimers();
    setAnswers(INITIAL_CONSULTATION_ANSWERS);
    setDraft('');
    setErrorMsg('');
    setIsTyping(false);
    setCopied(false);
    setShowPreview(false);
    setCurrentStep('goal');
    setIntroStage(2);
  };

  const handleCopyTelegram = async () => {
    const ok = await copyTextToClipboard(formattedMessage);
    if (ok) {
      setCopied(true);
      onNotify(
        formatTemplate(c.summary.copiedToast, { handle: CONTACT.telegramHandle }),
        'success'
      );
      window.setTimeout(() => setCopied(false), 3000);
    } else {
      onNotify(c.summary.copyFailToast, 'error');
    }
  };

  const getBotPromptText = (step: ConsultationStepId): string => {
    if (step === 'issueDetail') {
      const goalKey = answers.goal ?? 'consult';
      return c.prompts.issueDetail[goalKey];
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
        if (answers.conditionCustomText.trim() && (!answers.condition || answers.condition === 'unknown')) {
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

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#04060A]/80 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={c.modalAria}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="chat-modal-in flex flex-col w-full h-[100dvh] sm:h-[min(88vh,780px)] sm:max-w-3xl bg-[#0B101B] sm:rounded-2xl border-0 sm:border sm:border-slate-800/90 shadow-2xl overflow-hidden">
        {/* Header */}
        <header className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 h-16 border-b border-slate-800/80 bg-[#080B12]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-lg bg-[#111D30] border border-slate-700/70 flex items-center justify-center shrink-0">
              <Wrench className="h-4 w-4 text-[#00D4FF]" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {c.assistantName}
              </p>
              <p className="text-[11.5px] text-slate-400 truncate">
                {c.assistantSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {prevStepAvailable && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 cursor-pointer transition-colors"
                aria-label={c.back}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{c.back}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 cursor-pointer transition-colors"
              aria-label={c.restart}
              title={c.restart}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{c.restart}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 cursor-pointer transition-colors"
              aria-label={c.close}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Subtle Progress Hairline */}
        <div className="shrink-0 bg-[#080B12] px-4 sm:px-6 pb-2.5 pt-2 border-b border-slate-800/60">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
            <span className="tabular-nums">
              {currentStep === 'summary'
                ? c.summary.heading
                : formatTemplate(c.stepLabel, {
                    current: progress.current,
                    total: progress.total,
                  })}
            </span>
            <span className="font-mono tabular-nums text-[#00D4FF]">
              {progress.percent}%
            </span>
          </div>
          <div className="h-1 w-full rounded-full bg-slate-800/80 overflow-hidden">
            <div
              className="h-full bg-[#2583FF] transition-all duration-300 ease-out"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </div>

        {/* Scrollable Conversation Area */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
          {/* Opening Greeting */}
          <div className="chat-message-in flex flex-col items-start gap-2 max-w-[88%] sm:max-w-[82%]">
            <div className="rounded-2xl rounded-tl-sm bg-[#121A29] border border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-200">
              {c.greeting1}
            </div>
            {introStage >= 1 && (
              <div className="chat-message-in rounded-2xl rounded-tl-sm bg-[#121A29] border border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-200">
                {c.greeting2}
              </div>
            )}
          </div>

          {/* Answered Step History */}
          {completedSteps.map((stepId) => {
            const ack = getBotAckText(stepId);
            return (
              <React.Fragment key={stepId}>
                {/* Assistant question */}
                <div className="flex flex-col items-start max-w-[88%] sm:max-w-[82%]">
                  <div className="rounded-2xl rounded-tl-sm bg-[#121A29] border border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-200">
                    {getBotPromptText(stepId)}
                  </div>
                </div>

                {/* User reply with edit affordance */}
                <div className="flex flex-col items-end gap-1 ml-auto max-w-[88%] sm:max-w-[80%]">
                  <div className="rounded-2xl rounded-tr-sm bg-[#2583FF] px-4 py-2.5 text-sm leading-relaxed text-white">
                    {getUserBubbleText(stepId)}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJumpBackToStep(stepId)}
                    className="inline-flex items-center gap-1 px-1 text-[11px] text-slate-500 hover:text-[#00D4FF] cursor-pointer transition-colors"
                  >
                    <Edit3 className="h-3 w-3" />
                    {c.edit}
                  </button>
                </div>

                {/* Assistant contextual acknowledgment */}
                {ack && (
                  <div className="flex flex-col items-start max-w-[88%] sm:max-w-[82%]">
                    <div className="rounded-2xl rounded-tl-sm bg-[#121A29] border border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-300">
                      {ack}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}

          {/* Typing indicator */}
          {(isTyping || (currentStep === 'goal' && introStage < 2)) && (
            <div className="chat-message-in flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-[#121A29] border border-slate-800/80 px-4 py-3 w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 typing-dot-1" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 typing-dot-2" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 typing-dot-3" />
            </div>
          )}

          {/* Current Active Bot Prompt */}
          {!isTyping && !(currentStep === 'goal' && introStage < 2) && (
            <div className="chat-message-in flex flex-col items-start gap-2.5 w-full">
              <div className="max-w-[90%] sm:max-w-[82%] rounded-2xl rounded-tl-sm bg-[#121A29] border border-slate-800/80 px-4 py-3 text-sm leading-relaxed text-slate-100">
                {getBotPromptText(currentStep)}
              </div>

              {/* Contextual inline options for Goal step */}
              {currentStep === 'goal' && (
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {c.goalOptions.map((option) => {
                    const isSelected = answers.goal === option.id && !answers.goalCustomText;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectGoal(option.id)}
                        className={`text-left rounded-xl border px-3.5 py-3 transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#2583FF] bg-[#13223A]'
                            : 'border-slate-800 bg-[#0E1524] hover:border-[#2583FF]/60 hover:bg-[#121D31]'
                        }`}
                      >
                        <p className="text-[13px] font-semibold text-white leading-snug">
                          {option.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-400 leading-snug">
                          {option.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Contextual inline options for Condition step */}
              {currentStep === 'condition' && (
                <div className="w-full flex flex-wrap gap-2 pt-1">
                  {c.conditionOptions.map((option) => {
                    const isSelected =
                      answers.condition === option.id && !answers.conditionCustomText;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectCondition(option.id)}
                        className={`rounded-lg border px-3.5 py-2 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#2583FF] bg-[#13223A] text-white'
                            : 'border-slate-800 bg-[#0E1524] text-slate-200 hover:border-[#2583FF]/60 hover:text-white'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Contextual quick-fill brands for Device step */}
              {currentStep === 'device' && (
                <div className="w-full flex flex-wrap gap-1.5 pt-0.5">
                  {QUICK_BRANDS.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setDraft((prev) =>
                          prev.toLowerCase().startsWith(brand.toLowerCase())
                            ? prev
                            : `${brand} `
                        );
                        inputRef.current?.focus();
                      }}
                      className="rounded-lg border border-slate-800 bg-[#0E1524] px-2.5 py-1.5 text-xs text-slate-300 hover:border-[#2583FF]/60 hover:text-white cursor-pointer transition-colors"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              )}

              {/* Contextual chips for Issue Detail */}
              {currentStep === 'issueDetail' && (
                <div className="w-full flex flex-wrap gap-2 pt-0.5">
                  {c.detailChips[activeGoalKey].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => appendChip(chip)}
                      className="rounded-lg border border-slate-800 bg-[#0E1524] px-3 py-1.5 text-xs text-slate-200 hover:border-[#2583FF]/60 hover:text-white cursor-pointer transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Contextual chips for Prior Actions */}
              {currentStep === 'priorActions' && (
                <div className="w-full flex flex-wrap gap-2 pt-0.5">
                  {c.priorActionChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => appendChip(chip)}
                      className="rounded-lg border border-slate-800 bg-[#0E1524] px-3 py-1.5 text-xs text-slate-200 hover:border-[#2583FF]/60 hover:text-white cursor-pointer transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Remote Method options */}
              {currentStep === 'remoteMethod' && (
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {c.remoteOptions.map((option) => {
                    const isSelected = answers.remoteMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectRemote(option.id)}
                        className={`text-left rounded-xl border px-3.5 py-3 transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#2583FF] bg-[#13223A]'
                            : 'border-slate-800 bg-[#0E1524] hover:border-[#2583FF]/60 hover:bg-[#121D31]'
                        }`}
                      >
                        <p className="text-[13px] font-semibold text-white">
                          {option.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {option.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* SUMMARY VIEW inside chatbot */}
              {currentStep === 'summary' && (
                <div className="w-full rounded-2xl border border-slate-800 bg-[#0F1726] p-4 sm:p-6 space-y-5 mt-1">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {c.summary.heading}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400">
                      {c.summary.subtitle}
                    </p>
                  </div>

                  {/* Direction & Estimate */}
                  <div className="space-y-3 pb-4 border-b border-slate-800/80">
                    <div>
                      <p className="text-[11.5px] font-medium text-slate-400">
                        {c.summary.directionLabel}
                      </p>
                      <p className="mt-1 text-sm sm:text-[15px] font-semibold text-white">
                        {direction.title}
                      </p>
                      <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-300">
                        {direction.explanation}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-400">
                        {direction.nextNote}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2 pt-3 border-t border-slate-800/60">
                      <span className="text-xs sm:text-sm text-slate-300">
                        {c.summary.estimateLabel}
                      </span>
                      <span
                        className={`font-mono text-lg sm:text-xl font-bold tabular-nums ${
                          recommendation.isFreeDiagnosis
                            ? 'text-[#00D4FF]'
                            : 'text-white'
                        }`}
                      >
                        {recommendation.calculation.totalLabel}
                      </span>
                    </div>

                    {/* Mandatory Price Estimation Warning */}
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
                      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
                      <p>{c.priceWarning}</p>
                    </div>
                  </div>

                  {/* Collected Details with inline Edit actions */}
                  <dl className="space-y-2.5 text-xs sm:text-[13px]">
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
                      value={
                        answers.goal
                          ? c.goalLabels[answers.goal]
                          : c.goalLabels.consult
                      }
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
                    {activeSteps.includes('priorActions') &&
                      answers.priorActions.trim() && (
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

                  {/* WhatsApp & Telegram Handoff (ONLY inside chatbot) */}
                  <div className="pt-4 border-t border-slate-800/80 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2583FF] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#3B93FF] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span className="truncate">{c.summary.sendWhatsApp}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyTelegram}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#00D4FF]/45 bg-[#0C1D2E] px-4 text-xs sm:text-sm font-semibold text-[#00D4FF] hover:bg-[#122940] cursor-pointer transition-colors whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 shrink-0" />
                            <span>{c.summary.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 shrink-0" />
                            <span>{c.summary.copyTelegram}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <a
                        href={CONTACT.telegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00D4FF] transition-colors"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>
                          {formatTemplate(c.summary.openTelegram, {
                            handle: CONTACT.telegramHandle,
                          })}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white cursor-pointer transition-colors"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{c.summary.restartBtn}</span>
                      </button>
                    </div>

                    <p className="text-[11.5px] leading-relaxed text-slate-500">
                      {c.summary.telegramHint}
                    </p>

                    <button
                      type="button"
                      onClick={() => setShowPreview((prev) => !prev)}
                      className="text-xs text-slate-400 hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      {showPreview
                        ? c.summary.previewToggleHide
                        : c.summary.previewToggleShow}
                    </button>

                    {showPreview && (
                      <pre className="rounded-xl border border-slate-800 bg-[#080B12] p-3.5 whitespace-pre-wrap break-words font-mono text-[11.5px] leading-relaxed text-slate-300 max-h-60 overflow-y-auto">
                        {formattedMessage}
                      </pre>
                    )}

                    <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                      {c.summary.localNotice}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Sticky Composer Footer (hidden on summary and remoteMethod steps) */}
        {currentStep !== 'summary' && currentStep !== 'remoteMethod' && (
          <footer className="shrink-0 border-t border-slate-800/80 bg-[#080B12] px-4 sm:px-6 py-3.5 space-y-2">
            {errorMsg && (
              <p className="text-xs text-rose-400">{errorMsg}</p>
            )}

            <div className="flex items-end gap-2">
              {currentStep === 'issueDetail' || currentStep === 'notes' ? (
                <textarea
                  ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                  rows={2}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder={
                    currentStep === 'notes'
                      ? c.notesPlaceholder
                      : c.issuePlaceholder
                  }
                  disabled={isTyping}
                  className="lab-input flex-1 px-3.5 py-2.5 text-sm resize-none"
                />
              ) : (
                <input
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  type="text"
                  value={draft}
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
                  disabled={isTyping || (currentStep === 'goal' && introStage < 2)}
                  className="lab-input flex-1 h-11 px-3.5 text-sm"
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
                  className="inline-flex h-11 items-center justify-center gap-1 rounded-lg border border-slate-700/90 bg-[#111827] px-3 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white cursor-pointer transition-colors shrink-0 whitespace-nowrap"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{c.skip}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleNextTextStep}
                disabled={isTyping || (currentStep === 'goal' && introStage < 2)}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#2583FF] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[#3B93FF] disabled:opacity-50 cursor-pointer transition-colors shrink-0 whitespace-nowrap"
              >
                <span>{c.next}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {currentStep === 'notes' && (
              <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <ShieldAlert className="h-3.5 w-3.5 text-[#00D4FF] shrink-0" />
                <span>{c.privacyNote}</span>
              </p>
            )}
          </footer>
        )}
      </div>
    </div>
  );
};

interface SummaryRowProps {
  label: string;
  value: string;
  editLabel: string;
  onEdit: () => void;
}

const SummaryRow: React.FC<SummaryRowProps> = ({ label, value, editLabel, onEdit }) => (
  <div className="flex items-start justify-between gap-3 py-1.5 border-b border-slate-800/50 last:border-b-0">
    <dt className="text-slate-400 shrink-0 w-28 sm:w-36">{label}</dt>
    <dd className="text-slate-100 flex-1 text-left sm:text-right break-words min-w-0">
      {value}
    </dd>
    <button
      type="button"
      onClick={onEdit}
      className="text-[11px] text-slate-500 hover:text-[#00D4FF] cursor-pointer shrink-0 transition-colors"
      aria-label={`${editLabel} ${label}`}
    >
      {editLabel}
    </button>
  </div>
);
