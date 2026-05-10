import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Transaction } from 'src/transactions/entities/transaction.entity';
import { User } from 'src/users/entities/user.entity';
import {
    DataSource,
    Repository,
} from 'typeorm';

import { TransactionType } from '../transactions/enums/transaction-type.enum';
import { AdjustProductDto } from './dto/adjust-product.dto';

@Injectable()
export class ProductsService {

    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,

        @InjectRepository(Transaction)
        private readonly transactionRepository: Repository<Transaction>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        private readonly dataSource: DataSource,
    ) { }

    async create(createProductDto: CreateProductDto) {
        const existingProduct =
            await this.productRepository.findOne({
                where: {
                    sku: createProductDto.sku,
                },
            });

        if (existingProduct) {
            throw new ConflictException('SKU already exists');
        }

        const product =
            this.productRepository.create(
                createProductDto,
            );

        return await this.productRepository.save(
            product,
        );
    }

    async adjustStock(
        dto: AdjustProductDto,
    ) {
        return this.dataSource.transaction(
            async (manager) => {
                const product =
                    await manager.findOne(Product, {
                        where: {
                            id: dto.productId,
                        },
                    });

                if (!product) {
                    throw new NotFoundException(
                        'Product not found',
                    );
                }

                const user =
                    await manager.findOne(User, {
                        where: {
                            id: dto.userId,
                        },
                    });

                if (!user) {
                    throw new NotFoundException(
                        'User not found',
                    );
                }

                const previousStock =
                    product.stock;

                let newStock = previousStock;

                if (
                    dto.type ===
                    TransactionType.IN
                ) {
                    newStock += dto.quantity;
                }

                if (
                    dto.type ===
                    TransactionType.OUT
                ) {
                    if (
                        previousStock <
                        dto.quantity
                    ) {
                        throw new ConflictException(
                            'Insufficient stock',
                        );
                    }

                    newStock -= dto.quantity;
                }

                product.stock = newStock;

                await manager.save(product);

                const transaction =
                    manager.create(
                        Transaction,
                        {
                            user,
                            product,
                            type: dto.type,
                            quantity:
                                dto.quantity,
                            previousStock,
                            newStock,
                        },
                    );

                await manager.save(
                    transaction,
                );

                return {
                    message:
                        'Stock updated successfully',
                    previousStock,
                    newStock,
                };
            },
        );
    }

    async getStatus(
        productId: number,
    ) {
        const product =
            await this.productRepository.findOne({
                where: {
                    id: productId,
                },
            });

        if (!product) {
            throw new NotFoundException(
                'Product not found',
            );
        }

        return {
            id: product.id,
            name: product.name,
            sku: product.sku,
            stock: product.stock,
        };
    }
}
