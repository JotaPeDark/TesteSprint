import { IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CriaProdutoDto {
  @ApiProperty()
  @IsString()
  readonly nome: string;

  @ApiProperty()
  @IsString()
  readonly descricao: string;

  @ApiProperty()
  @IsNumber()
  readonly preco: number;
}