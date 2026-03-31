// models/refreshToken.model.ts

import { Model, DataTypes, Optional } from "sequelize";
import { sequelize } from "../config/db"; // adjust path if needed

// 1. Interface (attributes)
export interface RefreshTokenAttributes {
  id: string;
  userid: number;
  token: string;
  expiresat: Date;
  createdat?: Date;
  revoked: boolean;
  replacedbytoken?: string | null;
}

// 2. Creation attributes (optional fields during creation)
interface RefreshTokenCreationAttributes extends Optional<
  RefreshTokenAttributes,
  "id" | "createdat" | "revoked" | "replacedbytoken"
> {}

// 3. Model class
class RefreshToken
  extends Model<RefreshTokenAttributes, RefreshTokenCreationAttributes>
  implements RefreshTokenAttributes
{
  public id!: string;
  public userid!: number;
  public token!: string;
  public expiresat!: Date;
  public createdat!: Date;
  public revoked!: boolean;
  replacedbytoken?: string;
}

// 4. Init model
RefreshToken.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userid: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expiresat: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    revoked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    replacedbytoken: { 
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "refresh_tokens",
    timestamps: true,
    createdAt: 'createdat',
    updatedAt: false, // usually not needed for refresh tokens
  },
);

export default RefreshToken;
export type { RefreshTokenCreationAttributes };
