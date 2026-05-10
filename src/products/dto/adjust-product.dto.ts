import {
    IsEnum,
    IsInt,
    Min,
} from 'class-validator';

import { TransactionType } from '../../transactions/enums/transaction-type.enum';

export class AdjustProductDto {
    @IsInt()
    productId: number;

    @IsInt()
    userId: number;

    @IsEnum(TransactionType)
    type: TransactionType;

    @IsInt()
    @Min(1)
    quantity: number;
}