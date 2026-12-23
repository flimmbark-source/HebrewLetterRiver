import React, { useMemo, useState } from 'react';
import badgesCatalog from '../data/badges.json';
import Icon from '../components/Icon.jsx';
import { useProgress, STAR_LEVEL_SIZE } from '../context/ProgressContext.jsx';
import { DEFAULT_PROFILE_NAME } from '../data/profileAvatars.js';
import { useLocalization } from '../context/LocalizationContext.jsx';

const SECTION_GROUPS = [
  { key: 'letterRiver', label: 'Letter River', sections: ['classic', 'special', 'polyglot', 'dedication'] },
  { key: 'bridgeBuilder', label: 'Bridge Builder', sections: ['bridgeBuilder'] },
  { key: 'deepScript', label: 'Deep Script', sections: ['deepScript'] }
];

const DEFAULT_FALLBACK_GROUP = { key: 'moreAchievements', label: 'More Achievements', sections: [] };

function formatBadgeNameFromId(id = '') {
  return id
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function getBadgeCopy(badge, t, gameName, goal) {
  const localizedName = badge.nameKey ? t(badge.nameKey) : '';
  const localizedSummary = badge.summaryKey ? t(badge.summaryKey, { gameName, goal }) : '';
  const name = typeof localizedName === 'string' && localizedName.trim().length > 0
    ? localizedName
    : (badge.name || formatBadgeNameFromId(badge.id));
  const summary = typeof localizedSummary === 'string' && localizedSummary.trim().length > 0
    ? localizedSummary
    : (badge.summary || (goal === 1
      ? t('ui.achievementsView.completeOneMilestone', 'Complete {{count}} milestone.', { count: goal })
      : t('ui.achievementsView.completeMilestones', 'Complete {{count}} milestones.', { count: goal })));
  return { name, summary };
}

const SECTION_COLORS = {
  classic: { accent: 'var(--app-mode-river)', bg: 'var(--app-mode-river-bg)', surface: 'var(--app-mode-river-surface)' },
  special: { accent: 'var(--app-mode-deep)', bg: 'var(--app-mode-deep-bg)', surface: 'var(--app-mode-deep-surface)' },
  polyglot: { accent: 'var(--app-mode-vocab)', bg: 'var(--app-mode-vocab-bg)', surface: 'var(--app-mode-vocab-surface)' },
  dedication: { accent: 'var(--app-mode-bridge)', bg: 'var(--app-mode-bridge-bg)', surface: 'var(--app-mode-bridge-surface)' },
  bridgeBuilder: { accent: 'var(--app-mode-bridge)', bg: 'var(--app-mode-bridge-bg)', surface: 'var(--app-mode-bridge-surface)' },
  deepScript: { accent: 'var(--app-mode-deep)', bg: 'var(--app-mode-deep-bg)', surface: 'var(--app-mode-deep-surface)' },
  default: { accent: 'var(--app-mode-planks)', bg: 'var(--app-mode-planks-bg)', surface: 'var(--app-mode-planks-surface)' },
};

function AwardCard({ badge, progress, onClaim, t }) {
  const totalTiers = badge.tiers.length;
  const unclaimed = Array.isArray(progress?.unclaimed) ? progress.unclaimed : [];
  const nextReward = unclaimed[0] ?? null;
  const tier = Math.max(progress?.tier ?? 0, 0);
  const tierIndex = Math.min(tier, totalTiers - 1);
  const tierSpec = badge.tiers[tierIndex];
  const goal = tierSpec?.goal ?? 1;
  const current = nextReward ? goal : Math.min(progress?.progress ?? 0, goal);
  const pct = Math.min((current / goal) * 100, 100);
  const { name, summary } = getBadgeCopy(badge, t, t('app.title'), goal);
  const sc = SECTION_COLORS[badge.section] ?? SECTION_COLORS.default;

  return (
    <button
      type="button"
      onClick={() => nextReward && onClaim(badge.id, nextReward.tier)}
      disabled={!nextReward}
      className={`stable-card w-full rounded-xl p-4 text-left transition-all duration-200 ${nextReward ? 'hover:scale-[1.01]' : ''}`}
      style={{ background: nextReward ? sc.surface : 'var(--app-card-bg)', border: `1px solid ${nextReward ? sc.bg : 'var(--app-card-border)'}` }}
    >
      <div className="mb-2 flex items-center justify-between">
        <h4 className="line-clamp-1-stable font-bold" style={{ color: 'var(--app-on-surface)' }}>{name}</h4>
        {nextReward ? <span className="rounded-full px-2 py-1 text-[10px] font-black shadow-sm" style={{ background: sc.accent, color: '#fff' }}>{t('ui.achievementsView.claimStars', 'CLAIM +{{stars}}', { stars: nextReward.stars })}</span> : null}
      </div>
      <p className="line-clamp-2-stable text-xs" style={{ color: 'var(--app-muted)' }}>{summary}</p>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full" style={{ background: 'rgba(0,0,0,0.06)' }}>
        <div className="progress-fill h-full rounded-full" style={{ width: `${pct}%`, background: sc.accent }}></div>
      </div>
    </button>
  );
}

export default function AchievementsView() {
  const { player, badges, activeBadges, starLevelSize, claimBadgeReward } = useProgress();
  const { t } = useLocalization();
  const [claiming, setClaiming] = useState(false);
  const [isAllAchievementsExpanded, setIsAllAchievementsExpanded] = useState(false);

  const starsPerLevel = starLevelSize ?? STAR_LEVEL_SIZE;
  const totalStarsEarned = Math.max(0, Math.floor(player?.totalStarsEarned ?? player?.stars ?? 0));
  const level = Math.max(1, player?.level ?? Math.floor(totalStarsEarned / starsPerLevel) + 1);
  const levelProgress = Math.max(0, Math.min(player?.levelProgress ?? (totalStarsEarned % starsPerLevel), starsPerLevel));
  const levelPercent = starsPerLevel > 0 ? Math.round((levelProgress / starsPerLevel) * 100) : 0;

  const recentBadge = useMemo(() => {
    if (!player.latestBadge) return null;
    const badge = badgesCatalog.find((item) => item.id === player.latestBadge.id);
    return badge ?? null;
  }, [player.latestBadge]);
  const gameName = t('app.title');

  const activeBadgeSpecs = useMemo(() => {
    return (activeBadges ?? [])
      .map((id) => badgesCatalog.find((badge) => badge.id === id))
      .filter(Boolean);
  }, [activeBadges]);

  const allBadges = useMemo(
    () => badgesCatalog.map((badge) => ({ badge, state: badges?.[badge.id] ?? { tier: 0, progress: 0, unclaimed: [] } })),
    [badges]
  );


  const sectionGroups = useMemo(() => {
    const knownSections = new Set(SECTION_GROUPS.flatMap((group) => group.sections));
    const discoveredSections = new Set(allBadges.map(({ badge }) => badge.section).filter(Boolean));
    const extraSections = Array.from(discoveredSections).filter((section) => !knownSections.has(section));
    if (extraSections.length === 0) return SECTION_GROUPS;
    return [
      ...SECTION_GROUPS,
      {
        ...DEFAULT_FALLBACK_GROUP,
        sections: extraSections
      }
    ];
  }, [allBadges]);

  const milestones = useMemo(() => {
    const active = activeBadgeSpecs.slice(1, 3);
    if (active.length > 0) return active;
    return badgesCatalog.slice(0, 2);
  }, [activeBadgeSpecs]);
  const claimableAwards = useMemo(
    () =>
      allBadges
        .filter(({ state }) => Array.isArray(state.unclaimed) && state.unclaimed.length > 0)
        .map(({ badge }) => badge),
    [allBadges]
  );

  const upcomingByGroup = useMemo(() => {
    return sectionGroups.map((group) => ({
      ...group,
      badges: (() => {
        const candidates = allBadges
          .filter(({ badge, state }) => {
            if (!group.sections.includes(badge.section)) return false;
            return !Array.isArray(state.unclaimed) || state.unclaimed.length === 0;
          })
          .sort((a, b) => (b.state.progress ?? 0) - (a.state.progress ?? 0));

        const inProgress = candidates.filter(({ state }) => (state.progress ?? 0) > 0);
        const source = inProgress.length > 0 ? inProgress : candidates.slice(0, 3);
        return source.map(({ badge }) => badge);
      })()
    }));
  }, [allBadges, sectionGroups]);

  const upcoming = useMemo(
    () =>
      upcomingByGroup
        .flatMap((group) => group.badges)
        .slice(0, 6),
    [upcomingByGroup]
  );

  const allByGroup = useMemo(() => {
    return sectionGroups.map((group) => ({
      ...group,
      badges: allBadges
        .filter(({ badge }) => group.sections.includes(badge.section))
        .map(({ badge }) => badge)
    }));
  }, [allBadges, sectionGroups]);
  const totalAchievementCount = allBadges.length;
  const playerName = player?.name || DEFAULT_PROFILE_NAME;

  const handleClaim = (badgeId, tier) => {
    if (claiming) return;
    setClaiming(true);
    Promise.resolve(claimBadgeReward(badgeId, tier)).finally(() => setClaiming(false));
  };

  return (
        <div
      className="min-h-screen pb-36"
      style={{
        fontFamily: 'var(--app-language-font, "Nunito", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif)',
        color: 'var(--app-on-surface)'
      }}
    >
      <main className="mx-auto max-w-2xl stagger-children">
        <section className="relative mb-10 animate-fade-in-up">
          <div className="stable-card relative overflow-hidden rounded-xl p-8 shadow-lg" style={{ background: 'linear-gradient(135deg, var(--app-primary-light) 0%, var(--app-primary) 50%, #145e42 100%)', color: 'var(--app-on-primary)' }}>
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl" style={{ background: 'var(--app-primary-container)', opacity: 0.2 }}></div>
            <div className="relative z-10">
              <p className="mb-1 text-sm font-bold opacity-80">{t('ui.achievementsView.currentMilestone', 'CURRENT MILESTONE • {{name}}', { name: playerName })}</p>
              <h2 className="mb-4 text-3xl font-extrabold tracking-tight" style={{ fontFamily: '"Baloo 2", system-ui, sans-serif' }}>{t('ui.achievementsView.level', 'Level {{level}}', { level })}</h2>
              <div className="mb-2 h-4 w-full overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }}><div className="progress-fill h-full rounded-full" style={{ width: `${levelPercent}%`, background: 'linear-gradient(90deg, #4ae898, #80f0b8)' }}></div></div>
              <div className="flex justify-between text-xs font-bold">
                <span>{t('ui.achievementsView.xpToLevel', '{{current}} / {{total}} XP TO LEVEL {{level}}', { current: levelProgress, total: starsPerLevel, level: Math.min(level + 1, 15) })}</span>
                <span style={{ color: 'var(--app-primary-container)' }}>{t('ui.achievementsView.percentCompleted', '{{percent}}% COMPLETED', { percent: levelPercent })}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10 grid grid-cols-2 gap-4">
          <div className="stable-card col-span-2 flex items-center justify-between overflow-hidden rounded-xl p-6" style={{ background: 'var(--app-mode-bridge-surface)', border: '1px solid var(--app-mode-bridge-bg)' }}>
            <div className="flex-1">
              <span className="mb-3 inline-block rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider" style={{ background: 'var(--app-mode-bridge-bg)', color: 'var(--app-mode-bridge)' }}>{t('ui.achievementsView.mostRecent', 'Most Recent')}</span>
              <h3 className="line-clamp-1-stable mb-1 text-xl font-bold" style={{ color: 'var(--app-on-surface)' }}>
                {recentBadge ? getBadgeCopy(recentBadge, t, gameName, recentBadge?.tiers?.[0]?.goal ?? 1).name : t('ui.achievementsView.polyglotPioneer', 'Polyglot Pioneer')}
              </h3>
              <p className="line-clamp-2-stable text-sm" style={{ color: 'var(--app-muted)' }}>
                {recentBadge ? getBadgeCopy(recentBadge, t, gameName, recentBadge?.tiers?.[0]?.goal ?? 1).summary : t('ui.achievementsView.polyglotPioneerSummary', 'Completed 5 different language paths.')}
              </p>
            </div>
            <div className="ml-4 flex h-20 w-20 items-center justify-center rounded-full shadow-sm" style={{ background: 'var(--app-mode-bridge-bg)' }}><Icon name="emoji_events" className="text-4xl" style={{ color: 'var(--app-mode-bridge)' }} filled /></div>
          </div>

          {milestones.map((badge, index) => {
            const state = badges?.[badge.id];
            const goal = badge.tiers[Math.min(state?.tier ?? 0, badge.tiers.length - 1)]?.goal ?? 1;
            const current = Math.min(state?.progress ?? 0, goal);
            const pct = Math.round((current / goal) * 100);
            const mColors = index === 0
              ? { surface: 'var(--app-mode-deep-surface)', border: 'var(--app-mode-deep-bg)', accent: 'var(--app-mode-deep)', bg: 'var(--app-mode-deep-bg)' }
              : { surface: 'var(--app-mode-planks-surface)', border: 'var(--app-mode-planks-bg)', accent: 'var(--app-mode-planks)', bg: 'var(--app-mode-planks-bg)' };
            return (
              <div key={badge.id} className="stable-card flex flex-col rounded-xl p-5" style={{ background: mColors.surface, border: `1px solid ${mColors.border}` }}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full shadow-sm" style={{ background: mColors.bg }}><Icon name={index === 0 ? 'history_edu' : 'auto_awesome'} style={{ color: mColors.accent }} filled /></div>
                <div>
                  <h4 className="line-clamp-1-stable mb-1 text-lg font-bold leading-tight" style={{ color: 'var(--app-on-surface)' }}>{getBadgeCopy(badge, t, gameName, goal).name}</h4>
                  <p className="line-clamp-2-stable text-xs" style={{ color: 'var(--app-muted)' }}>{getBadgeCopy(badge, t, gameName, goal).summary}</p>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full" style={{ background: 'rgba(0,0,0,0.06)' }}><div className="progress-fill h-full rounded-full" style={{ width: `${pct}%`, background: mColors.accent }}></div></div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="mb-10 space-y-3">
          <h3 className="text-lg font-bold" style={{ color: 'var(--app-primary)', fontFamily: '"Baloo 2", system-ui, sans-serif' }}>{t('ui.achievementsView.claimableAwards', 'Claimable Awards')}</h3>
          {claimableAwards.map((badge) => (
            <AwardCard key={badge.id} badge={badge} progress={badges?.[badge.id]} onClaim={handleClaim} t={t} />
          ))}
          {claimableAwards.length === 0 ? (
            <p className="text-xs font-semibold" style={{ color: 'var(--app-outline)' }}>{t('ui.achievementsView.noClaimable', 'No currently claimable achievements.')}</p>
          ) : null}
          {claiming ? <p className="text-xs font-semibold" style={{ color: 'var(--app-muted)' }}>{t('ui.achievementsView.claimingReward', 'Claiming reward...')}</p> : null}
        </section>

        <h3 className="mb-6 text-xl font-extrabold" style={{ color: 'var(--app-primary)', fontFamily: '"Baloo 2", system-ui, sans-serif' }}>{t('ui.achievementsView.upcomingMilestones', 'Upcoming Milestones')}</h3>
        <div className="mb-10 space-y-4">
          {upcomingByGroup.map((group) => {
            const gc = SECTION_COLORS[group.sections?.[0]] ?? SECTION_COLORS.default;
            return (
            <div key={group.key} className="space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-widest" style={{ color: gc.accent }}>{t(`ui.achievementsView.groups.${group.key}`, group.label)}</h4>
              {group.badges.length > 0 ? (
                group.badges.map((badge) => {
                  const state = badges?.[badge.id];
                  const goal = badge.tiers[Math.min(state?.tier ?? 0, badge.tiers.length - 1)]?.goal ?? 1;
                  const current = Math.min(state?.progress ?? 0, goal);
                  const pct = Math.round((current / goal) * 100);
                  const bc = SECTION_COLORS[badge.section] ?? gc;
                  return (
                    <div key={badge.id} className="stable-card flex items-center gap-5 rounded-xl p-4 transition-all duration-200" style={{ border: `1px solid ${bc.bg}`, background: 'var(--app-card-bg)' }}>
                      <div className="relative">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full shadow-sm" style={{ background: bc.bg }}><Icon name="workspace_premium" style={{ color: bc.accent }} /></div>
                        <div className="absolute -bottom-1 -right-1 rounded-full p-1 shadow-sm" style={{ background: 'var(--app-card-bg)' }}><Icon name="lock" className="text-[14px]" style={{ color: bc.accent }} /></div>
                      </div>
                      <div className="flex-1">
                        <div className="mb-1 flex items-end justify-between">
                          <h4 className="line-clamp-1-stable font-bold" style={{ color: 'var(--app-on-surface)' }}>{getBadgeCopy(badge, t, gameName, goal).name}</h4>
                          <span className="text-[10px] font-bold" style={{ color: bc.accent }}>{current}/{goal}</span>
                        </div>
                        <p className="line-clamp-2-stable mb-2 text-xs" style={{ color: 'var(--app-muted)' }}>{getBadgeCopy(badge, t, gameName, goal).summary}</p>
                        <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: 'rgba(0,0,0,0.06)' }}><div className="progress-fill h-full rounded-full" style={{ width: `${pct}%`, background: bc.accent }}></div></div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-xl p-3 text-xs font-semibold" style={{ background: 'var(--app-card-bg)', color: 'var(--app-outline)' }}>{t('ui.achievementsView.noInProgressSection', 'No in-progress milestones in this section.')}</div>
              )}
            </div>
            );
          })}
          {upcoming.length === 0 ? (
            <div className="rounded-xl p-3 text-xs font-semibold" style={{ background: 'var(--app-card-bg)', color: 'var(--app-outline)' }}>{t('ui.achievementsView.noInProgress', 'No milestones in progress yet.')}</div>
          ) : null}
        </div>

        <section className="mt-10 space-y-3">
          <button
            type="button"
            onClick={() => setIsAllAchievementsExpanded((prev) => !prev)}
            className="btn-press flex w-full items-center justify-between rounded-xl px-4 py-3 text-left shadow-sm"
            style={{ background: 'var(--app-card-bg)', border: '1px solid var(--app-card-border)' }}
            aria-expanded={isAllAchievementsExpanded}
          >
            <h3 className="text-lg font-bold" style={{ color: 'var(--app-primary)' }}>{t('ui.achievementsView.allAchievements', 'All Achievements ({{count}})', { count: totalAchievementCount })}</h3>
            <Icon name={isAllAchievementsExpanded ? 'expand_less' : 'expand_more'} style={{ color: 'var(--app-primary)' }} />
          </button>

          {isAllAchievementsExpanded ? (
            allByGroup.map((group) => {
              const agc = SECTION_COLORS[group.sections?.[0]] ?? SECTION_COLORS.default;
              return (
              <div key={group.key} className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-widest" style={{ color: agc.accent }}>{t(`ui.achievementsView.groups.${group.key}`, group.label)}</h4>
                <div className="space-y-2">
                  {group.badges.map((badge) => (
                    <AwardCard key={badge.id} badge={badge} progress={badges?.[badge.id]} onClaim={handleClaim} t={t} />
                  ))}
                </div>
              </div>
              );
            })
          ) : null}

          {isAllAchievementsExpanded && totalAchievementCount === 0 ? (
            <div className="rounded-xl p-3 text-xs font-semibold" style={{ background: 'var(--app-card-bg)', color: 'var(--app-outline)' }}>{t('ui.achievementsView.noAchievements', 'No achievements available yet.')}</div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
