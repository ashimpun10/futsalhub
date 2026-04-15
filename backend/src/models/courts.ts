import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/db.js";

/* 1. Interface for all attributes */
interface CourtAttributes {
  id: number;
  name: string;
  rating?: number;
  phone_number: string;
  address: string;
  rate: number;
  image?: string;
  book?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

/* 2. Attributes that are optional during creation */
interface CourtCreationAttributes extends Optional<
  CourtAttributes,
  "id" | "rating" | "image" | "book" | "created_at" | "updated_at"
> {}

/* 3. Model class */
class Court
  extends Model<CourtAttributes, CourtCreationAttributes>
  implements CourtAttributes
{
  public id!: number;
  public name!: string;
  public rating?: number;
  public phone_number!: string;
  public address!: string;
  public rate!: number;
  public image?: string;
  public book?: boolean;
  public created_at?: Date;
  public updated_at?: Date;
}

/* 4. Model initialization */
Court.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    rating: {
      type: DataTypes.DECIMAL(3, 2),
      validate: {
        min: 0,
        max: 5,
      },
    },
    phone_number: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    rate: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: false,
    },
    image: {
      type: DataTypes.TEXT,
    },
    book: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: "courts",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Court;
export type { CourtAttributes, CourtCreationAttributes };
