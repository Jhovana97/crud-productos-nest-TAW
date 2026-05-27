import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductoEntity } from './entidades/producto.entity';
import { Repository } from 'typeorm';
import { CreaProductoDTO } from './dto/producto.dto';

@Injectable()
export class ProductosService {
    constructor(@InjectRepository(ProductoEntity) private repositorio: Repository<ProductoEntity>) {}
    async obtTodo() {
        return await this.repositorio.find();
    }
    async obtProducto(id: number) {
        return await this.repositorio.findOne({where: {id}});
    }
    async insertar(productoDTO: CreaProductoDTO) {
        const producto = this.repositorio.create(productoDTO);
        return await this.repositorio.save(producto);
    }
}
