import { PartialType } from '@nestjs/swagger';
import { CriaProdutoDto } from '../cria-produto.dto/cria-produto.dto';

export class AtualizaProdutoDto extends PartialType(CriaProdutoDto) {}