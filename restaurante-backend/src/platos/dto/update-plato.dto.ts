import { IsString, IsNotEmpty, IsNumber, IsPositive, IsBoolean, IsOptional } from 'class-validator';

export class UpdatePlatoDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  nombre?: string;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  precio?: number;

  @IsBoolean()
  @IsOptional()
  disponible?: boolean;
}
