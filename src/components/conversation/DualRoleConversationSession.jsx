import { useState, useCallback, useEffect } from 'react';
import ConversationBriefScreen from './ConversationBriefScreen.jsx';
import ConversationBeatScreen from './ConversationBeatScreen.jsx';
import ConversationRecapScreen from './ConversationRecapScreen.jsx';
import {
  createSession,
  updateSession,
  completeSession,
  savePhraseToSRS
} from '../../lib/conversationProgressStorage.ts';
import {
  expandScriptToSteps,
  getCurrentStep
} from '../../data/conversation/dualRoleConversation.ts';
import { buildRouteStopBeatPlan } from '../../data/conversation/routeBeatPlanner.js';
import { useLocalization } from '../../context/LocalizationContext.jsx';

export default function DualRoleConversationSession({
  scenario,
  script,
  onExit
}) {
  const { t } = useLocalization();
  const [sessionId, setSessionId] = useState(null);
  const [screen, setScreen] = useState('brief');
  const [currentBeatIndex, setCurrentBeatIndex] = useState(0);
  const [attemptHistory, setAttemptHistory] = useState([]);
  const [savedLineIds, setSavedLineIds] = useState([]);
  const [expandedSteps, setExpandedSteps] = useState([]);
  const [activeSteps, setActiveSteps] = useState([]);

  useEffect(() => {
    if (script) {
      const steps = expandScriptToSteps(script, true);
      setExpandedSteps(steps);
    }
  }, [script]);

  useEffect(() => {
    setActiveSteps(expandedSteps);
  }, [expandedSteps]);

  const createPlanFromSteps = useCallback((steps) => {
    return {
      scenarioId: scenario.metadata.id,
      beats: steps.map(step => ({
        lineId: step.lineId,
        moduleId: step.moduleId,
        config: {
          ...step.config,
          stepType: step.stepType,
          role: step.role
        }
      })),
      planName: 'dual-role'
    };
  }, [scenario]);

  useEffect(() => {
    if (!sessionId && activeSteps.length > 0) {
      const plan = createPlanFromSteps(activeSteps);
      const newSessionId = createSession({
        scenarioId: scenario.metadata.id,
        plan,
        currentBeatIndex: 0,
        attemptHistory: [],
        savedLineIds: [],
        startedAt: new Date().toISOString()
      });
      setSessionId(newSessionId);
    }
  }, [sessionId, activeSteps, scenario, createPlanFromSteps]);

  const resetToBeatScreen = useCallback((steps) => {
    setActiveSteps(steps);
    setSessionId(null);
    setScreen('beat');
    setCurrentBeatIndex(0);
    setAttemptHistory([]);
    setSavedLineIds([]);
  }, []);

  const handleStart = useCallback(() => {
    resetToBeatScreen(expandedSteps);
  }, [expandedSteps, resetToBeatScreen]);

  const buildStepsForRouteStop = useCallback((routeStop) => {
    const selectedSegments = Array.isArray(routeStop?.segments)
      ? routeStop.segments
      : [routeStop].filter(Boolean);

    const routeStopSteps = buildRouteStopBeatPlan({
      scenario,
      routeStop,
      segments: selectedSegments,
      fallbackSteps: expandedSteps
    });

    return routeStopSteps.length > 0 ? routeStopSteps : expandedSteps;
  }, [expandedSteps, scenario]);

  const handleStartSegment = useCallback((segmentOrRouteStop) => {
    const segmentSteps = buildStepsForRouteStop(segmentOrRouteStop);
    resetToBeatScreen(segmentSteps);
  }, [buildStepsForRouteStop, resetToBeatScreen]);

  const handleStartVoiceWarmup = useCallback((segmentOrRouteStop) => {
    const routeSteps = buildStepsForRouteStop(segmentOrRouteStop);
    const seenLineIds = new Set();
    const voiceSteps = routeSteps
      .filter((step) => {
        if (!step?.lineId || seenLineIds.has(step.lineId)) return false;
        seenLineIds.add(step.lineId);
        return true;
      })
      .map((step, index) => ({
        ...step,
        id: `${step.id || 'voice-warmup'}-speech-${index}`,
        moduleId: 'speechLineRecognition',
        stepType: 'reinforce',
        config: {
          ...step.config,
          routeBeatRole: 'speechLineRecognition',
          voiceWarmup: true
        }
      }));

    resetToBeatScreen(voiceSteps.length > 0 ? voiceSteps : routeSteps);
  }, [buildStepsForRouteStop, resetToBeatScreen]);

  const handleBeatComplete = useCallback((attemptResult) => {
    const updatedHistory = [...attemptHistory, attemptResult];
    setAttemptHistory(updatedHistory);

    if (sessionId) {
      updateSession(sessionId, {
        attemptHistory: updatedHistory,
        currentBeatIndex: currentBeatIndex + 1
      });
    }

    const nextIndex = currentBeatIndex + 1;
    if (nextIndex < activeSteps.length) {
      setCurrentBeatIndex(nextIndex);
    } else {
      if (sessionId) {
        completeSession(sessionId);
      }
      setScreen('recap');
    }
  }, [attemptHistory, currentBeatIndex, activeSteps.length, sessionId]);

  const handleSavePhrase = useCallback((lineId) => {
    if (!savedLineIds.includes(lineId)) {
      const updatedSaved = [...savedLineIds, lineId];
      setSavedLineIds(updatedSaved);

      if (sessionId) {
        savePhraseToSRS(scenario.metadata.id, lineId, sessionId);
      }
    }
  }, [savedLineIds, sessionId, scenario.metadata.id]);

  const handlePracticeAgain = useCallback(() => {
    setScreen('brief');
    setCurrentBeatIndex(0);
    setAttemptHistory([]);
    setSavedLineIds([]);
    setActiveSteps(expandedSteps);
    setSessionId(null);
  }, [expandedSteps]);

  const handleReviewSaved = useCallback(() => {
    console.log('Review saved phrases:', savedLineIds);
    onExit();
  }, [savedLineIds, onExit]);

  const handleBackToBrief = useCallback(() => {
    setScreen('brief');
    setActiveSteps(expandedSteps);
  }, [expandedSteps]);

  if (expandedSteps.length === 0) {
    return (
      <div className="min-h-screen bg-[#fbf4e4] text-[#173d2e] flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⌛</div>
          <p className="text-lg text-[#4e665b]">{t('ui.dualRoleSession.loading', 'Loading conversation...')}</p>
        </div>
      </div>
    );
  }

  if (screen === 'brief') {
    const briefScenario = {
      ...scenario,
      metadata: {
        ...scenario.metadata,
        lineCount: script.turns.length,
        titleKey: script.title,
        subtitleKey: script.description
      },
      defaultPlan: createPlanFromSteps(expandedSteps),
      segments: scenario.segments
    };

    return (
      <ConversationBriefScreen
        scenario={briefScenario}
        onStart={handleStart}
        onStartSegment={handleStartSegment}
        onStartVoiceWarmup={handleStartVoiceWarmup}
        onBack={onExit}
      />
    );
  }

  if (screen === 'beat') {
    const currentStep = getCurrentStep(activeSteps, currentBeatIndex);

    if (!currentStep) {
      setScreen('recap');
      return null;
    }

    const currentBeat = {
      lineId: currentStep.lineId,
      moduleId: currentStep.moduleId,
      config: currentStep.config
    };

    return (
      <ConversationBeatScreen
        scenario={scenario}
        beat={currentBeat}
        beatIndex={currentBeatIndex}
        totalBeats={activeSteps.length}
        attemptHistory={attemptHistory}
        onBeatComplete={handleBeatComplete}
        onSavePhrase={handleSavePhrase}
        onExit={handleBackToBrief}
      />
    );
  }

  if (screen === 'recap') {
    return (
      <ConversationRecapScreen
        scenario={scenario}
        attemptHistory={attemptHistory}
        savedLineIds={savedLineIds}
        onFinish={onExit}
        onPracticeAgain={handlePracticeAgain}
        onReviewSaved={handleReviewSaved}
      />
    );
  }

  return null;
}
