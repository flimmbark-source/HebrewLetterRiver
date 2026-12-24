// Hebrew supplemental translations for newer UI keys.
export const hebrewSupplementalDictionary = {
  common: {
    active: 'פעיל',
    day: 'יום',
    days: 'ימים'
  },
  app: {
    brand: { name: 'נהר האותיות' },
    playMode: {
      title: 'בחרו מצב',
      close: 'סגרו',
      letterRiver: {
        name: 'נהר האותיות',
        description: 'תפסו אותיות כשהן זורמות במורד הנהר'
      },
      vocabBuilder: {
        name: 'בונה אוצר מילים',
        description: 'שחקו כדי ללמוד ולתרגל אוצר מילים'
      },
      deepScript: {
        name: 'כתב עמוק',
        description: 'חקרו מבוך אינסופי בעזרת מילים מאוצר המילים'
      }
    }
  },
  home: {
    languageLearning: { title: 'למידת שפה' },
    profile: { learningSince: 'לומד מאז {{date}}' },
    profileOverview: { title: 'סקירת פרופיל' },
    gameActivity: {
      title: 'פעילות משחק',
      empty: 'התחל משחק והפעילות האחרונה שלך תופיע כאן.'
    },
    progress: {
      levelLabel: 'רמה {{level}}',
      recentMastery: 'שליטה אחרונה',
      emptyMastery: 'תפוס כמה אותיות כדי לפתוח את שורת השליטה שלך.'
    },
    quest: {
      dailyGoal: 'יעד יומי',
      minutesPerDay: 'דקות ביום',
      minutesPerDayValue: '{{minutes}} דקות / יום'
    },
    reminders: { title: 'תזכורות' },
    cta: {
      letterRiver: 'נהר האותיות',
      startLetters: 'התחל ללמוד אותיות דרך משחק',
      showAllModes: 'הצג את כל המצבים'
    },
    footer: {
      syncNotice: 'ההתקדמות שלך מסונכרנת אוטומטית עם חשבון הענן שלך.',
      privacyPolicy: 'מדיניות פרטיות'
    }
  },
  dailyReview: {
    title: 'חזרה יומית',
    allCaughtUp: 'הכול מעודכן!',
    checkBackTomorrow: 'עבודה מצוינת. חזרו מחר.',
    lettersDue_one: 'אות אחת לחזרה',
    lettersDue_other: '{{count}} אותיות לחזרה',
    wordsDue_one: 'מילה אחת לתרגול',
    wordsDue_other: '{{count}} מילים לתרגול',
    focusOn: 'התמקדו ב־{{symbol}} ({{name}})'
  },
  streak: {
    startJourney: 'התחילו את המסע שלכם!',
    greatStart: 'התחלה מצוינת! המשיכו כך',
    buildingMomentum: 'אתה צובר תנופה!',
    onFire: 'אתה על הגל!',
    incredibleDedication: 'התמדה מדהימה!',
    legendaryCommitment: 'מחויבות אגדית!',
    todayComplete: 'היום: הושלם',
    todayNotYet: 'היום: עדיין לא',
    daysUntilMilestone_one: 'עוד יום אחד עד {{label}}!',
    daysUntilMilestone_other: 'עוד {{count}} ימים עד {{label}}!',
    repair: 'תקנו רצף (20 כוכבים)',
    restoreTo: 'שחזרו ל־{{count}} ימים',
    personalBest: 'השיא האישי: {{count}} ימים',
    freezeAvailable_one: 'מגן רצף אחד זמין',
    freezeAvailable_other: '{{count}} מגני רצף זמינים'
  },
  bridgeBuilder: {
    sections: {
      foundations: { title: 'יסודות' },
      daily_life: { title: 'חיי יום־יום' },
      people_social: { title: 'אנשים וחיי חברה' },
      meaning_builders: { title: 'בוני משמעות' },
      cafe_talk: { title: 'שיחת בית קפה' }
    },
    vocabJourney: {
      title: 'מסע אוצר מילים',
      startPath: 'התחילו את מסלול הלמידה שלכם',
      noPacks: 'אין עדיין חבילות זמינות.',
      allPacks: 'כל החבילות',
      currentPack: 'החבילה הנוכחית',
      currentGoal: 'לחצו לפרטים נוספים',
      learnEverydayWords: 'למדו {{count}} מילים יומיומיות',
      tapForPackDetails: 'הקישו כדי לראות פרטי חבילה',
      openDetailsFor: 'פתחו פרטים עבור {{title}}',
      packDetails: 'פרטי חבילה',
      closePackDetails: 'סגרו פרטי חבילה',
      savePack: 'שמרו חבילה',
      continueLearningWords: 'המשיכו ללמוד מילים חדשות.',
      recommendedNext: 'השלב הבא המומלץ',
      moreWaysToLearn: 'עוד דרכים ללמוד',
      optionLoosePlanksTitle: 'חיזוק — קורות משוחררות',
      optionLoosePlanksSubtitle: 'חזקו בעזרת תרגול ממוקד.',
      optionReviewTitle: 'חזרה — החזרה של היום',
      optionReviewSubtitle: 'חזור על מילים כדי לזכור אותן.',
      optionDeepScriptTitle: 'אתגר — כתב עמוק',
      optionDeepScriptSubtitle: 'בדוק עומק באמצעות כתיבה ושליפה מהזיכרון.',
      optionReadTitle: 'קריאה — שיחת בית קפה',
      optionReadSubtitle: 'ראה את המילים בתוך שיחה אמיתית.',
      todaysReviewWords: 'החזרה של היום — {{count}} מילים',
      keepWordsStrong: 'שמור על המילים שלך חזקות.',
      completePackToUnlockReview: 'השלם חבילה כדי לפתוח חזרה.',
      readInContextTitle: 'קריאה בהקשר — שיחת בית קפה',
      readInContextLockedSubtitle: 'נפתח אחרי החבילה הזו.',
      missingPackContent: 'התוכן של החבילה הזו עדיין לא זמין בשפת התרגול שנבחרה.',
      loadingWords: 'טוען מילים...',
      packLearningProgress: 'התקדמות לימוד החבילה',
      currentSectionProgress: '{{section}} · {{percent}}% הושלם',
      statusOpenPath: 'מסלול פתוח',
      statusLocked: 'נעול',
      statusComplete: 'הושלם',
      statusCurrent: 'נוכחי',
      stageNotStarted: 'לא התחיל',
      stageFirstLook: 'מבט ראשון',
      stageMeaning: 'משמעות',
      stageReview: 'חזרה',
      stageChallenge: 'אתגר',
      stageReadyForChallenge: 'מוכן לאתגר',
      stageStrengtheningMemory: 'מחזק זיכרון',
      stageLearningMeanings: 'לומד משמעויות',
      stageNewPack: 'חבילה חדשה',
      actionBridgeTitle: 'בונה אוצר מילים',
      actionBridgeSubtitle: 'הדרך הטובה ביותר לפגוש לראשונה את המילה, הצליל והמשמעות.',
      actionStartBridge: 'התחל: בונה אוצר מילים',
      actionContinueBridge: 'המשך: בונה אוצר מילים',
      actionLoosePlanksTitle: 'חיזוק — קורות משוחררות',
      actionLoosePlanksSubtitle: 'חזק בעזרת תרגול ממוקד.',
      actionContinueLoosePlanks: 'המשך: קורות משוחררות',
      actionDeepScriptTitle: 'אתגר — כתב עמוק',
      actionDeepScriptSubtitle: 'בדוק עומק באמצעות כתיבה ושליפה מהזיכרון.',
      actionContinueDeepScript: 'המשך: כתב עמוק',
      actionReviewTitle: 'חזרה',
      actionReviewSubtitle: 'שמור על המילים האלה טריות.',
      actionReviewPack: 'חזור על החבילה הזו'
    }
  },
  packs: {
    greetings_01: {
      title: 'ברכות',
      description: 'שלום, תודה ונימוס בסיסי'
    },
    pronouns_01: {
      title: 'כינויי גוף',
      description: 'אני, אתה ואת — כינויי גוף בסיסיים'
    },
    pronouns_02: {
      title: 'כינויי גוף 2',
      description: 'הוא, היא, אנחנו והם'
    },
    family_01: {
      title: 'משפחה',
      description: 'אמא, אבא, משפחה ובית'
    },
    family_02: {
      title: 'משפחה 2',
      description: 'חבר, ילד, הורה, שכן ועוד'
    },
    food_01: {
      title: 'אוכל ושתייה',
      description: 'לחם, מים, קפה ועוד'
    },
    food_02: {
      title: 'אוכל ושתייה 2',
      description: 'אוכל, מים וקפה'
    },
    adjectives_01: {
      title: 'תארים',
      description: 'טוב, גדול, קטן ויפה'
    },
    adjectives_02: {
      title: 'תארים 2',
      description: 'נהדר, נחמד, יפה, רע ועוד'
    },
    adjectives_03: {
      title: 'תארים 3',
      description: 'מכוער ומוזר'
    },
    numbers_01: {
      title: 'מספרים',
      description: 'ספירה מאחד עד חמש'
    },
    colors_01: {
      title: 'צבעים',
      description: 'אדום, כחול, ירוק ועוד'
    },
    everyday_objects_01: {
      title: 'חפצים יומיומיים',
      description: 'ספר, טלפון, שולחן ודלת'
    },
    everyday_objects_02: {
      title: 'חפצים יומיומיים 2',
      description: 'ספר, טלפון ודבר'
    }
  }
};
