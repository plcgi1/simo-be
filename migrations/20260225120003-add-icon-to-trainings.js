"use strict";

export const up = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(`
    ALTER TABLE trainings ADD COLUMN icon VARCHAR(255);
  `);

  await queryInterface.sequelize.query(`
    UPDATE trainings SET icon = CASE
      WHEN slug = 'morning-calm' THEN '🌅'
      WHEN slug = 'morning-focus' THEN '☀️'
      WHEN slug = 'evening-recovery' THEN '🌙'
      WHEN slug = 'cognitive-control' THEN '🎯'
    END
  `);
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(`ALTER TABLE trainings DROP COLUMN icon;`);
};
