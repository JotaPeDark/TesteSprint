import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProdutosModule } from './produtos/produtos.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/crud_db'),
    ProdutosModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}