import React from 'react';
import { useLocalization } from '../../context/LocalizationContext.jsx';

export default function RunStatusBar({ runState }) {
  const { t } = useLocalization();
  if (!runState) return null;

  const healthPips = [];
  for (let i = 0; i < runState.maxHealth; i++) {
    healthPips.push(
      <span
        key={i}
        className={`ds-health-pip ${i < runState.health ? 'ds-health-pip--full' : 'ds-health-pip--empty'}`}
      >
        {i < runState.health ? '♥' : '♡'}
      </span>
    );
  }

  return (
    <div className="ds-status-bar">
      <div className="ds-status-health">
        {healthPips}
      </div>
      <div className="ds-status-progress">
        {t('ui.runStatusBar.won', '{{count}} won', { count: runState.combatsWon })}
      </div>
    </div>
  );
}
