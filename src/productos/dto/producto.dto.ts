import { IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";

export class CreaProductoDTO {
    @IsString({message: "El nombre debe ser una cadena de texto"})
    @IsNotEmpty({message: "El nombre no puede ir vacío"})
    nombre: string = " ";
    @IsNumber({}, {message: "El precio debe ser un número"})
    @IsPositive({message: "El precio debe ser un número positivo"})
    precio: number = 0;
}
 
export class ActualizaProductoDTO {

    @IsString({message: "El nombre debe ser una cadena de texto"})
    @IsNotEmpty({message: "El nombre no puede ir vacío"})
    nombre?: string ;
    @IsNumber({}, {message: "El precio debe ser un número"})
    @IsPositive({message: "El precio debe ser un número positivo"})
    precio?: number ;
}