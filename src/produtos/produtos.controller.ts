import { Controller, Get, Post, Put, Delete, Body, Param, NotFoundException } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { CriaProdutoDto } from './dto/cria-produto.dto/cria-produto.dto';
import { AtualizaProdutoDto } from './dto/atualiza-produto.dto/atualiza-produto.dto';
import { Produto } from './schemas/produto.schema/produto.schema';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly produtosService: ProdutosService) {}

  @Post()
  async criar(@Body() criaProdutoDto: CriaProdutoDto): Promise<Produto> {
    return this.produtosService.criar(criaProdutoDto);
  }

  @Get()
  async buscarTodos(): Promise<Produto[]> {
    return this.produtosService.buscarTodos();
  }

  @Get(':id')
  async buscarPorId(@Param('id') id: string): Promise<Produto> {
    const produto = await this.produtosService.buscarPorId(id);
    if (!produto) {
      throw new NotFoundException('Produto não encontrado.');
    }
    return produto;
  }

  @Put(':id')
  async atualizar(@Param('id') id: string, @Body() atualizaProdutoDto: AtualizaProdutoDto): Promise<Produto> {
    const produto = await this.produtosService.atualizar(id, atualizaProdutoDto);
    if (!produto) {
      throw new NotFoundException('Produto não encontrado.');
    }
    return produto;
  }

  @Delete(':id')
  async remover(@Param('id') id: string): Promise<Produto> {
    const produto = await this.produtosService.remover(id);
    if (!produto) {
      throw new NotFoundException('Produto não encontrado.');
    }
    return produto;
  }
}