import { DataTypes, Model, UUIDV4 } from "sequelize";
import type { InferAttributes, InferCreationAttributes, CreationOptional, Sequelize } from "sequelize";

type OrderStatus = "new" | "contacted" | "agreed" | "done" | "cancelled";

export class Order extends Model<InferAttributes<Order>, InferCreationAttributes<Order>> {
    declare OrderID: CreationOptional<string>;
    declare Description: CreationOptional<string | null>;
    declare Status: CreationOptional<OrderStatus>;
    declare Price: CreationOptional<number | null>;
    declare OrderedAt: CreationOptional<Date>;
    declare ServiceID: CreationOptional<string | null>;
    declare CustomerID: CreationOptional<string | null>;
}




export default function initOrderModel (
    sequelize: Sequelize
) {
    Order.init(
        {
            OrderID: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },
            Description: {
                type: DataTypes.STRING,
                allowNull: true
            },
            Status: {
                type: DataTypes.ENUM("new", "contacted", "agreed", "done", "cancelled"),
                allowNull: false,
                defaultValue: "new"
            },
            Price: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: true
            },
            OrderedAt: {
                type: DataTypes.DATE,
                allowNull: true
            },
            //võõrvõtmed
            ServiceID: {
                type: DataTypes.UUID,
                allowNull: true
            },
            CustomerID: {
                type: DataTypes.UUID,
                allowNull: true
            }
        },
        {
            sequelize,
            modelName: "Order",
            createdAt: "OrderedAt",
        }
    )
    console.log(Order === sequelize.models.Order);
    return Order;
}