"use strict";

export const up = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(`
    INSERT INTO practices (id, type, slug, name, description, settings, icon, "createdAt", "updatedAt") VALUES
    (uuid_generate_v4(), 'stroop', 'stroop-test',
      '{"i18n": {"en": "Stroop Test", "ru": "Тест Струпа"}}',
      '{"i18n": {"en": "Identify the outer circle color while ignoring the inner distractor. Measures cognitive interference and executive control.", "ru": "Определи цвет внешнего круга, игнорируя внутренний дистрактор. Измеряет когнитивную интерференцию и исполнительный контроль."}}',
      '{"totalTrials": 20, "stimulusTimeoutMs": 2500, "isiMs": 400, "congruentRatio": 0.3}',
      '🎨', NOW(), NOW())
  `);
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(`DELETE FROM practices WHERE slug = 'stroop-test';`);
};
