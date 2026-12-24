import React, { useEffect, useState, useCallback } from 'react';
import { useProgress, STREAK_MILESTONES } from '../context/ProgressContext.jsx';
import { on } from '../lib/eventBus.js';
import Modal from './ui/Modal.jsx';
import Icon from './Icon.jsx';
import { useLocalization } from '../context/LocalizationContext.jsx';

export default function StreakMilestoneModal() {
  const { t } = useLocalization();
  const { streak, claimStreakMilestone } = useProgress();
  const [pendingMilestone, setPendingMilestone] = useState(null);
  const [isClaimed, setIsClaimed] = useState(false);

  // Listen for milestone events
  useEffect(() => {
    const off = on('streak:milestones-pending', (payload) => {
      const milestones = payload?.milestones ?? [];
      if (milestones.length > 0) {
        setPendingMilestone(milestones[0]);
        setIsClaimed(false);
      }
    });
    return off;
  }, []);

  // Also check for unclaimed milestones on mount
  useEffect(() => {
    const milestonesClaimed = streak.milestonesClaimed ?? [];
    for (const milestone of STREAK_MILESTONES) {
      if (streak.current >= milestone.days && !milestonesClaimed.includes(milestone.days)) {
        setPendingMilestone(milestone);
        setIsClaimed(false);
        break;
      }
    }
  }, [streak.current, streak.milestonesClaimed]);

  const handleClaim = useCallback(() => {
    if (!pendingMilestone) return;
    const result = claimStreakMilestone(pendingMilestone.days);
    if (result?.success) {
      setIsClaimed(true);
      setTimeout(() => {
        setPendingMilestone(null);
        setIsClaimed(false);
      }, 2000);
    }
  }, [pendingMilestone, claimStreakMilestone]);

  const handleClose = () => setPendingMilestone(null);

  return (
    <Modal
      isOpen={!!pendingMilestone}
      onClose={handleClose}
      titleId="streak-milestone-title"
      className="max-w-sm"
    >
      <div className="relative overflow-hidden p-8 text-center">
        {/* Glow effect */}
        <div
          className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: 'rgba(245, 158, 11, 0.2)' }}
        />

        <div className="relative z-10">
          {/* Flame icon */}
          <div className="mb-4 flex justify-center">
            <Icon name="local_fire_department" className="text-7xl" filled style={{ color: '#f97316' }} />
          </div>

          <h2
            id="streak-milestone-title"
            className="text-2xl font-black"
            style={{ color: 'var(--app-on-surface)' }}
          >
            {pendingMilestone ? t(`ui.progressContext.milestone${pendingMilestone.days}`, pendingMilestone.label) : null}
          </h2>

          <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--app-muted)' }}>
            {t('ui.streakMilestoneModal.streakAchieved', '{{days}}-day streak achieved!', { days: pendingMilestone?.days })}
          </p>

          <div
            className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5"
            style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(249, 115, 22, 0.15))',
              border: '1px solid rgba(245, 158, 11, 0.3)'
            }}
          >
            <span className="text-2xl">&#11088;</span>
            <span className="text-xl font-black" style={{ color: '#f59e0b' }}>
              {t('ui.streakMilestoneModal.bonusStars', '+{{stars}} stars', { stars: pendingMilestone?.stars })}
            </span>
          </div>

          {!isClaimed ? (
            <button
              type="button"
              onClick={handleClaim}
              className="btn-press mt-6 w-full rounded-xl py-4 text-base font-bold shadow-lg transition-all"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                color: '#fff'
              }}
            >
              {t('ui.streakMilestoneModal.claimReward', 'Claim Reward')}
            </button>
          ) : (
            <div className="mt-6 flex items-center justify-center gap-2 py-4">
              <Icon name="check_circle" className="text-xl" filled style={{ color: 'var(--app-primary)' }} />
              <span className="text-base font-bold" style={{ color: 'var(--app-primary)' }}>
                {t('ui.streakMilestoneModal.claimed', 'Claimed!')}
              </span>
            </div>
          )}

          {!isClaimed && (
            <button
              type="button"
              onClick={handleClose}
              className="mt-3 text-sm font-medium transition-colors"
              style={{ color: 'var(--app-muted)' }}
            >
              {t('ui.streakMilestoneModal.claimLater', 'Claim later')}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
