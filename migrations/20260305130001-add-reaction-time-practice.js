export const up = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(
    `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`,
  );
  await queryInterface.sequelize.query(`
    INSERT INTO practices (id, type, slug, name, description, settings, icon, "createdAt", "updatedAt")
    VALUES (
      uuid_generate_v4(),
      'reactionTime',
      'reaction-time-test',
      '{"i18n": {"en": "Reaction Time", "ru": "Время реакции"}}',
      '{"i18n": {"en": "Tap when the circle turns green. Measures processing speed.", "ru": "Нажми, когда круг станет зелёным. Измеряет скорость обработки."}}',
      '{"totalTrials": 5, "minWaitMs": 1500, "maxWaitMs": 4000, "resultDisplayMs": 1200, "tooEarlyDisplayMs": 800}',
      '⚡',
      NOW(),
      NOW()
    );
  `);
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(
    `DELETE FROM practices WHERE slug = 'reaction-time-test';`,
  );
};
