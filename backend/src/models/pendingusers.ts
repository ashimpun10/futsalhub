import { Model, DataTypes, Optional } from "sequelize";
import { sequelize } from "../config/db"; 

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
}

// Creation attributes (id and created_at are optional during creation)
interface PendingUserCreationAttributes extends Optional<PendingUserAttributes, "id" | "attempts" | "created_at" | "expire"> {}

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
      unique: true,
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
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    expire: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW, // We'll handle +1 hour in code before creation if needed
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
  },
  {
    sequelize,
    tableName: "pending_users",
    timestamps: false, // since you already have created_at
  }
);

export default PendingUser; 
export type { PendingUserAttributes, PendingUserCreationAttributes };