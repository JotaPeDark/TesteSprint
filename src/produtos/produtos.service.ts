import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Produto, ProdutoDocumento } from './schemas/produto.schema/produto.schema';
import { CriaProdutoDto } from './dto/cria-produto.dto/cria-produto.dto';
import { AtualizaProdutoDto } from './dto/atualiza-produto.dto/atualiza-produto.dto';

@Injectable()
export class ProdutosService {
  constructor(
    @InjectModel(Produto.name) private readonly produtoModelo: Model<ProdutoDocumento>,
  ) {}

  async criar(criaProdutoDto: CriaProdutoDto): Promise<Produto> {
    const produtoCriado = await this.produtoModelo.create(criaProdutoDto);
    return produtoCriado;
  }

  async buscarTodos(): Promise<Produto[]> {
    return this.produtoModelo.find().exec();
  }

  async buscarPorId(id: string): Promise<Produto | null> {
    return this.produtoModelo.findById(id).exec();
  }

  async atualizar(id: string, atualizaProdutoDto: AtualizaProdutoDto): Promise<Produto | null> {
    return this.produtoModelo.findByIdAndUpdate(id, atualizaProdutoDto, { new: true }).exec();
  }

  async remover(id: string): Promise<Produto | null> {
    return this.produtoModelo.findByIdAndDelete(id).exec();
  }
}