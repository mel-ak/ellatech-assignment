import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    sku: string;

    @IsInt()
    @Min(0)
    stock: number;
}