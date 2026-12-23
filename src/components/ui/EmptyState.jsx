import React from 'react';
import Icon from '../Icon.jsx';
import { useLocalization } from '../../context/LocalizationContext.jsx';

/**
 * Reusable empty-state component.
 *
 * @param {object}   props
 * @param {string}   props.icon         - Material Symbols icon name
 * @param {string}   props.title        - Heading text
 * @param {string}   [props.description] - Explanatory text
 * @param {string}   [props.actionLabel] - Optional CTA button label
 * @param {function} [props.onAction]    - Optional CTA click handler
 * @param {string}   [props.className]   - Additional CSS classes
 */
export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-12 px-6 text-center ${className}`}
    >
      {icon && (
        <Icon
          name={icon}
          className="mb-4"
          style={{
            fontSize: '56px',
            color: 'var(--app-muted)',
            opacity: 0.45,
          }}
        />
      )}
      {title && (
        <h3
          className="text-lg font-bold mb-1"
          style={{ color: 'var(--app-on-surface)' }}
        >
          {title}
        </h3>
      )}
      {description && (
        <p
          className="text-sm max-w-xs"
          style={{ color: 'var(--app-muted)' }}
        >
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          className="mt-5 rounded-full px-6 py-2.5 text-sm font-bold transition-colors"
          style={{
            background: 'var(--app-primary)',
            color: 'var(--app-on-primary)',
          }}
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

// ─── Pre-built empty states ─────────────────────────────────

export function DailyQuestsEmpty() {
  const { t } = useLocalization();
  return (
    <EmptyState
      icon="task_alt"
      title={t('ui.emptyState.questsCompleteTitle', 'All quests complete!')}
      description={t('ui.emptyState.questsCompleteDescription', 'Come back tomorrow for new daily challenges.')}
    />
  );
}

export function AchievementsEmpty({ onAction }) {
  const { t } = useLocalization();
  return (
    <EmptyState
      icon="emoji_events"
      title={t('ui.emptyState.noAchievementsTitle', 'No achievements yet')}
      description={t('ui.emptyState.noAchievementsDescription', 'Start playing to earn your first achievement!')}
      actionLabel={t('ui.emptyState.startPlaying', 'Start playing')}
      onAction={onAction}
    />
  );
}

export function ReviewsEmpty() {
  const { t } = useLocalization();
  return (
    <EmptyState
      icon="check_circle"
      title={t('ui.emptyState.nothingToReviewTitle', 'Nothing to review')}
      description={t('ui.emptyState.nothingToReviewDescription', "Great work! You're all caught up.")}
    />
  );
}
