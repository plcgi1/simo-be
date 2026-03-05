"use strict";

export const up = async ({ context: queryInterface }) => {
  // 1. Insert practices
  await queryInterface.sequelize.query(`
    INSERT INTO practices (id, type, slug, name, description, settings, icon, "createdAt", "updatedAt") VALUES
    (uuid_generate_v4(), 'breathing', 'box-breathing-test1',
      '{"i18n": {"en": "Box Breathing", "ru": "Квадрат"}}',
      '{"i18n": {"en": "Navy SEALs method. Balance your nervous system through even breathing.", "ru": "Метод Navy SEALs. Балансировка нервной системы через равномерное дыхание."}}',
      '[{"inhale": 4, "holdIn": 4, "exhale": 4, "holdOut": 4, "rounds": 2}]',
      '📦', NOW(), NOW())
  `);

  // 2. Insert trainings with practice UUID arrays resolved by slug
  await queryInterface.sequelize.query(`
    INSERT INTO trainings (id, type, slug, name, description, practices, "createdAt", "updatedAt") VALUES
    (uuid_generate_v4(), 'free', 'morning-calm-test1',
      '{"i18n": {"en": "Morning Calm test", "ru": "Утреннее спокойствие - test"}}',
      '{"i18n": {"en": "A combination of breathing techniques for a calm start to the day.", "ru": "Комбинация дыхательных техник для спокойного начала дня."}}',
      ARRAY[
        (SELECT id FROM practices WHERE slug = 'box-breathing-test')
      ],
      NOW(), 
      NOW())
  `);
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(`DELETE FROM practices WHERE slug='box-breathing-test1';`);
  await queryInterface.sequelize.query(`DELETE FROM trainings WHERE slug='morning-calm-test1';`);
};
