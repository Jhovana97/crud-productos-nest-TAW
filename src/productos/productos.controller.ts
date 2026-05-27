import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreaProductoDTO } from './dto/producto.dto';

@Controller('productos')
export class ProductosController {

    constructor(private readonly productosService: ProductosService) {}

    @Get()
    obtTodo(){
        return this.productosService.obtTodo();
    }
    @Get(":id")
    obtProducto(@Param("id", ParseIntPipe) id: number){
        return this.productosService.obtProducto(id);
    }
    @Post()
    @HttpCode(HttpStatus.CREATED)
    inserta(@Body() productoDTO: CreaProductoDTO){
        return this.productosService.insertar(productoDTO);
    }
}
