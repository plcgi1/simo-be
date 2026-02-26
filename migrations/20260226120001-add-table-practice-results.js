import { Sequelize, DataTypes } from "sequelize";

export const up = async ({ context: queryInterface }) => {
  await queryInterface.createTable("practice_results", {
    id: {
      type: DataTypes.UUID,
      defaultValue: Sequelize.literal("uuid_generate_v4()"),
      primaryKey: true,
      allowNull: false,
    },
    trainingSessionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "training_sessions", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "users", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    practiceType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    practiceIndex: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    simonEffectMs: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    accuracyPercent: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    averageRtMs: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    correctCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    totalTrials: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    resultData: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  await queryInterface.addIndex("practice_results", ["userId", "practiceType"], {
    name: "practice_results_userId_practiceType_idx",
  });
  await queryInterface.addIndex("practice_results", ["trainingSessionId"], {
    name: "practice_results_trainingSessionId_idx",
  });
  await queryInterface.addIndex("practice_results", ["userId", "completedAt"], {
    name: "practice_results_userId_completedAt_idx",
  });
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.dropTable("practice_results");
};
