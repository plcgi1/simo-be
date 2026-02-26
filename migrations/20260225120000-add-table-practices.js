import { Sequelize, DataTypes } from "sequelize";

export const up = async ({ context: queryInterface }) => {
  await queryInterface.sequelize.query(
    `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`,
  );
  await queryInterface.createTable("practices", {
    id: {
      type: DataTypes.UUID,
      defaultValue: Sequelize.literal("uuid_generate_v4()"),
      primaryKey: true,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    description: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    settings: {
      type: DataTypes.JSONB,
    },
    icon: {
      type: DataTypes.STRING,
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

  await queryInterface.addIndex("practices", ["slug"], {
    indicesType: "UNIQUE",
    type: "UNIQUE",
    name: "practices_slug_unique",
  });
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.dropTable("practices");
};
