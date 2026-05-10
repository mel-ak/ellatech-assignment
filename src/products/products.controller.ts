import { Controller, Post, Body, HttpCode, HttpStatus, Put, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { AdjustProductDto } from './dto/adjust-product.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(
        @Body() createProductDto: CreateProductDto,
    ) {
        return this.productsService.create(
            createProductDto,
        );
    }

    @Put('adjust')
    adjust(
        @Body()
        dto: AdjustProductDto,
    ) {
        return this.productsService.adjustStock(
            dto,
        );
    }

    @Get('status/:productId')
    getStatus(
        @Param(
            'productId',
            ParseIntPipe,
        )
        productId: number,
    ) {
        return this.productsService.getStatus(
            productId,
        );
    }
}
