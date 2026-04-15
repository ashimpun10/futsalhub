import { Model, DataTypes, Optional } from "sequelize";

import { sequelize } from "../config/db.js"; 

// Attributes interface
interface PendingUserAttributes {
  id: number;
  username: string;
  email: string;
  password: string;
  otp: string;
  expire: Date;
  attempts: number;
  created_at: Date;
  valid: boolean;
  fullname: string;
}

// Creation attributes (id and created_at are optional during creation)
interface PendingUserCreationAttributes extends Optional<PendingUserAttributes, "id" | "attempts" | "created_at" | "expire" | "valid"> {}

export class PendingUser extends Model<PendingUserAttributes, PendingUserCreationAttributes>
  implements PendingUserAttributes {
  public id!: number;
  public username!: string;
  public email!: string;
  public password!: string;
  public otp!: string;
  public expire!: Date;
  public attempts!: number;
  public created_at!: Date;
  public valid!: boolean;
  public fullname!: string; // Add fullname to the model

  // timestamps handled manually, no need for Sequelize automatic timestamps
}

PendingUser.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    otp: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    expire: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    attempts: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    valid: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    fullname: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "pending_users",
    timestamps: false, // since you already have created_at
  }
);

export default PendingUser; 
export type { PendingUserAttributes, PendingUserCreationAttributes };