import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transaction } from './entities/transaction.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TransactionsService {

    constructor(
        @InjectRepository(Transaction)
        private readonly transactionRepository: Repository<Transaction>,
    ) { }

    async findAll() {
        return this.transactionRepository.find({
            relations: {
                user: true,
                product: true,
            },
            order: {
                createdAt: 'DESC',
            },
        });
    }
}
