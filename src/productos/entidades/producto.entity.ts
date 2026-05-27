import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity ("productos")
export class ProductoEntity {
    @PrimaryGeneratedColumn()
    id: number= 0;
    @Column({length: 100, nullable: false})
    nombre: string = "";
    @Column({type: "decimal", precision: 10, scale: 2})
    precio: number = 0;
} 