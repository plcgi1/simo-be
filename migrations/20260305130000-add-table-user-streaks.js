import { Sequelize, DataTypes } from "sequelize";

export const up = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(
    `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`,
  );
  await queryInterface.createTable("user_streaks", {
    id: {
      type: DataTypes.UUID,
      defaultValue: Sequelize.literal("uuid_generate_v4()"),
      primaryKey: true,
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: { model: "users", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    currentStreak: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    longestStreak: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    lastActivityDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    brainLevel: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    totalXp: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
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

  await queryInterface.addIndex("user_streaks", ["userId"], {
    unique: true,
    name: "idx_user_streaks_user_id",
  });
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.dropTable("user_streaks");
};
