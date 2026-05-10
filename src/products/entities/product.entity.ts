import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Transaction } from "src/transactions/entities/transaction.entity";

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;
    
    @Column({
        unique: true,
    })
    @Column({
        default: 0
    })
    sku: string;
    
    @Column()
    stock: number;
    
    @OneToMany(() => Transaction, (transaction) => transaction.product)
    transactions: Transaction[];

    @CreateDateColumn()
    createdAt: Date;
    
    @UpdateDateColumn()
    updatedAt: Date;
}