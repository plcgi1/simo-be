"use strict";

export const up = async ({ context: queryInterface }) => {
  // 1. Insert practices
  await queryInterface.sequelize.query(`
    INSERT INTO practices (id, type, slug, name, description, settings, icon, "createdAt", "updatedAt") VALUES
    (uuid_generate_v4(), 'breathing', 'box-breathing',
      '{"i18n": {"en": "Box Breathing", "ru": "Квадрат"}}',
      '{"i18n": {"en": "Navy SEALs method. Balance your nervous system through even breathing.", "ru": "Метод Navy SEALs. Балансировка нервной системы через равномерное дыхание."}}',
      '[{"inhale": 4, "holdIn": 4, "exhale": 4, "holdOut": 4, "rounds": 20}]',
      '📦', NOW(), NOW()),

    (uuid_generate_v4(), 'breathing', '4-7-8-breathing',
      '{"i18n": {"en": "Relaxation 4-7-8", "ru": "Расслабление 4-7-8"}}',
      '{"i18n": {"en": "Technique for falling asleep and deep relaxation.", "ru": "Техника для засыпания и глубокого расслабления."}}',
      '[{"inhale": 4, "holdIn": 7, "exhale": 8, "holdOut": 0, "rounds": 15}]',
      '🌙', NOW(), NOW()),

    (uuid_generate_v4(), 'breathing', 'lion',
      '{"i18n": {"en": "Lion''s Breath", "ru": "Дыхание льва"}}',
      '{"i18n": {"en": "Simhasana technique from Hatha yoga. Releases tension in facial muscles, throat, and chest.", "ru": "Техника «Симхасана» из Хатха-йоги. Снятие напряжения в лицевых мышцах, горле и груди."}}',
      '[{"inhale": 5, "holdIn": 2, "exhale": 2, "holdOut": 0, "rounds": 30}]',
      '🦁', NOW(), NOW()),

    (uuid_generate_v4(), 'breathing', 'coherent-breathing',
      '{"i18n": {"en": "Coherent", "ru": "Когерентное"}}',
      '{"i18n": {"en": "5.5 breaths per minute — the gold standard for maximum heart rate variability (HRV).", "ru": "5.5 вдохов в минуту — золотой стандарт для максимальной вариабельности сердечного ритма (HRV)."}}',
      '[{"inhale": 5, "holdIn": 0, "exhale": 6, "holdOut": 0, "rounds": 1}]',
      '💎', NOW(), NOW()),

    (uuid_generate_v4(), 'breathing', 'relaxing-4-6',
      '{"i18n": {"en": "Relaxation 4-6", "ru": "Расслабление 4-6"}}',
      '{"i18n": {"en": "Extended exhale activates the vagus nerve. Gentle tension relief.", "ru": "Удлинённый выдох активирует блуждающий нерв. Мягкое снятие напряжения."}}',
      '[{"inhale": 4, "holdIn": 0, "exhale": 6, "holdOut": 0, "rounds": 1}]',
      '🍃', NOW(), NOW()),

    (uuid_generate_v4(), 'breathing', 'cyclic-sighing',
      '{"i18n": {"en": "Cyclic Sighing", "ru": "Циклические вздохи"}}',
      '{"i18n": {"en": "Stanford method. Exhale twice as long as inhale — proven best way to reduce stress in 5 minutes.", "ru": "Метод Стэнфорда. Выдох вдвое длиннее вдоха — лучший способ снять стресс за 5 минут."}}',
      '[{"inhale": 4, "holdIn": 0, "exhale": 8, "holdOut": 0, "rounds": 1}]',
      '🌊', NOW(), NOW()),

    (uuid_generate_v4(), 'breathing', 'wim-hof-breathing',
      '{"i18n": {"en": "Wim Hof Energy", "ru": "Энергия Вим Хофа"}}',
      '{"i18n": {"en": "Rapid deep breathing for a powerful energy boost and enhanced focus.", "ru": "Быстрое глубокое дыхание для мощного заряда энергии и повышения концентрации."}}',
      '[{"inhale": 2, "holdIn": 0, "exhale": 2, "holdOut": 0, "rounds": 30}]',
      '🔥', NOW(), NOW()),

    (uuid_generate_v4(), 'breathing', 'ladder-to-calm',
      '{"i18n": {"en": "Ladder to Calm", "ru": "Лестница спокойствия"}}',
      '{"i18n": {"en": "CBT technique: gradually lengthening exhale to gently ease out of anxiety.", "ru": "КПТ-техника: постепенное удлинение выдоха для мягкого выхода из тревоги."}}',
      '[{"inhale": 3, "holdIn": 0, "exhale": 3, "holdOut": 0, "rounds": 4}, {"inhale": 3, "holdIn": 0, "exhale": 5, "holdOut": 0, "rounds": 4}, {"inhale": 3, "holdIn": 0, "exhale": 7, "holdOut": 0, "rounds": 4}]',
      '🪜', NOW(), NOW()),

    (uuid_generate_v4(), 'simon', 'simon-test',
      '{"i18n": {"en": "Simon Task", "ru": "Тест Симона"}}',
      '{"i18n": {"en": "React to color, ignore position. 20 trials.", "ru": "Реагируй на цвет, игнорируй позицию. 20 проб."}}',
      '{"totalTrials": 20, "fixationMinMs": 500, "fixationMaxMs": 1500, "stimulusTimeoutMs": 2000, "feedbackDurationMs": 800}',
      '🧠', NOW(), NOW()),

    (uuid_generate_v4(), 'antisaccade', 'antisaccade-test',
      '{"i18n": {"en": "Antisaccade Task", "ru": "Антисаккадная задача"}}',
      '{"i18n": {"en": "When the symbol flashes, tap the opposite side.", "ru": "Когда вспыхивает символ, нажми противоположную сторону."}}',
      '{"totalTrials": 20, "fixationMinMs": 500, "fixationMaxMs": 1500, "stimulusTimeoutMs": 2000, "feedbackDurationMs": 800}',
      '⚡', NOW(), NOW());
  `);

  // 2. Insert trainings with practice UUID arrays resolved by slug
  await queryInterface.sequelize.query(`
    INSERT INTO trainings (id, type, slug, name, description, practices, "createdAt", "updatedAt") VALUES
    (uuid_generate_v4(), 'free', 'morning-calm',
      '{"i18n": {"en": "Morning Calm", "ru": "Утреннее спокойствие"}}',
      '{"i18n": {"en": "A combination of breathing techniques for a calm start to the day.", "ru": "Комбинация дыхательных техник для спокойного начала дня."}}',
      ARRAY[
        (SELECT id FROM practices WHERE slug = 'simon-test'),
        (SELECT id FROM practices WHERE slug = 'box-breathing'),
        (SELECT id FROM practices WHERE slug = '4-7-8-breathing'),
        (SELECT id FROM practices WHERE slug = 'simon-test')
      ],
      NOW(), NOW()),

    (uuid_generate_v4(), 'free', 'morning-focus',
      '{"i18n": {"en": "Morning Focus", "ru": "Утренний фокус"}}',
      '{"i18n": {"en": "Activation → balance → tuning. Three techniques for peak morning productivity.", "ru": "Активация → баланс → настройка. Три техники для максимальной продуктивности с утра."}}',
      ARRAY[
        (SELECT id FROM practices WHERE slug = 'simon-test'),
        (SELECT id FROM practices WHERE slug = 'wim-hof-breathing'),
        (SELECT id FROM practices WHERE slug = 'box-breathing'),
        (SELECT id FROM practices WHERE slug = 'coherent-breathing'),
        (SELECT id FROM practices WHERE slug = 'simon-test')
      ],
      NOW(), NOW()),

    (uuid_generate_v4(), 'free', 'evening-recovery',
      '{"i18n": {"en": "Evening Recovery", "ru": "Вечернее восстановление"}}',
      '{"i18n": {"en": "Gentle relaxation → stress relief → sleep preparation. Three techniques for quality rest.", "ru": "Мягкое расслабление → снятие стресса → подготовка ко сну. Три техники для качественного отдыха."}}',
      ARRAY[
        (SELECT id FROM practices WHERE slug = 'simon-test'),
        (SELECT id FROM practices WHERE slug = 'relaxing-4-6'),
        (SELECT id FROM practices WHERE slug = 'cyclic-sighing'),
        (SELECT id FROM practices WHERE slug = '4-7-8-breathing'),
        (SELECT id FROM practices WHERE slug = 'simon-test')
      ],
      NOW(), NOW()),

    (uuid_generate_v4(), 'free', 'cognitive-control',
      '{"i18n": {"en": "Cognitive Control", "ru": "Когнитивный контроль"}}',
      '{"i18n": {"en": "Inhibitory control training through antisaccade tasks and breathing. Suppress impulsive reactions.", "ru": "Тренировка тормозного контроля через антисаккадные задачи и дыхание. Подавление импульсивных реакций."}}',
      ARRAY[
        (SELECT id FROM practices WHERE slug = 'simon-test'),
        (SELECT id FROM practices WHERE slug = 'antisaccade-test'),
        (SELECT id FROM practices WHERE slug = 'box-breathing'),
        (SELECT id FROM practices WHERE slug = 'ladder-to-calm'),
        (SELECT id FROM practices WHERE slug = 'antisaccade-test'),
        (SELECT id FROM practices WHERE slug = 'simon-test')
      ],
      NOW(), NOW());
  `);
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(`DELETE FROM trainings;`);
  await queryInterface.sequelize.query(`DELETE FROM practices;`);
};
