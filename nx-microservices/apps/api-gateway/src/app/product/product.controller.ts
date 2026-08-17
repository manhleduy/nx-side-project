import { Controller, Inject, Get } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { PRODUCT_SERVICE_NAME, PRODUCTS_PACKAGE_NAME, ProductServiceClient } from '../../types/proto/products';
import { OnModuleInit } from '@nestjs/common';
@Controller('product')
export class ProductController implements OnModuleInit {
    productService = this.client.getService<ProductServiceClient>(PRODUCT_SERVICE_NAME);
    
    constructor(@Inject(PRODUCTS_PACKAGE_NAME) private client: ClientGrpc){}

    onModuleInit() {
        this.productService = this.client.getService<ProductServiceClient>(PRODUCT_SERVICE_NAME);
    }
    @Get()
    findOne(){
        return this.productService.getProduct({productId: 12});
    }
}
