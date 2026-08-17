import { Controller } from '@nestjs/common';
import { Observable } from 'rxjs';
import { 
    ProductServiceControllerMethods, 
    ProductServiceController, 
    ProductResponse, 
    ProductRequest 
} from '../proto/products';


@Controller('product')
@ProductServiceControllerMethods()
export class ProductController implements ProductServiceController {

    getProduct(request: ProductRequest) : Promise<ProductResponse>| Observable<ProductResponse> | ProductResponse {
        return {
            proudctId: 12,
            name: "Laptop",
            price: 1000,
        }
    }
}
