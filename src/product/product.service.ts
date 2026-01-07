import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm/repository/Repository.js';

@Injectable()
export class ProductService {
  constructor(@InjectRepository(Product) private ProductRepo: Repository<Product>) { }
  async create(createProductDto: CreateProductDto) {
    const product = this.ProductRepo.create(createProductDto)
    return this.ProductRepo.save(product)
  }



  async findAll() {
    return await this.ProductRepo.find()
  }

  async findOne(id: number) {
    const product = await this.ProductRepo.findOne({ where: { id } })
    if (!product) { throw new NotFoundException() }
    return product
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.ProductRepo.findOne({ where: { id } })
    if (!product) { throw new NotFoundException() }
    return this.ProductRepo.update(id, updateProductDto)
  }

  async remove(id: number) {
    return this.ProductRepo.delete(id)
  }
}