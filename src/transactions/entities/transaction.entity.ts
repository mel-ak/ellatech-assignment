import { Product } from "src/products/entities/product.entity";
import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TransactionType } from "../enums/transaction-type.enum";

@Entity('transactions')
export class Transaction {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.transactions, {
        nullable: false,
    })
    user: User;

    @ManyToOne(() => Product, (product) => product.transactions, {
        nullable: false,
    })
    product: Product;

    @Column({
        type: 'enum',
        enum: TransactionType,
    })
    type: TransactionType;

    @Column()
    quantity: number;

    @Column()
    previousStock: number;

    @Column()
    newStock: number;

    @CreateDateColumn()
    createdAt: Date;
}