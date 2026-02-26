import { Sequelize, DataTypes } from "sequelize";

export const up = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(
    `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`,
  );
  await queryInterface.createTable("training_sessions", {
    id: {
      type: DataTypes.UUID,
      defaultValue: Sequelize.literal("uuid_generate_v4()"),
      primaryKey: true,
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "users", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    trainingId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "trainings", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    startedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    durationMs: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    practiceCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  await queryInterface.addIndex("training_sessions", ["userId"], {
    name: "training_sessions_userId_idx",
  });
  await queryInterface.addIndex("training_sessions", ["trainingId"], {
    name: "training_sessions_trainingId_idx",
  });
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.dropTable("training_sessions");
};
