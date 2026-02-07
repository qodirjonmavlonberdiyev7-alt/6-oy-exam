import type { NextFunction, Request, Response } from "express"
import { Product } from "../model/product.model.js"
import type { CreateProductDto, UpdateProductDto } from "../dto/product.dto.js"
import { CustomErrorHandler } from "../utils/custom-error-handler.js"

export const getAllProducts = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await Product.findAll()
        res.status(200).json(products)
    } catch (error: any) {
        next(error)
    }
}

export const addProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {name, description, price, aksiya, image_url, brandId, categoryId, chegirma} = req.body as CreateProductDto;

        const existingProduct = await Product.findOne({where: {name}});
        if(existingProduct){
            throw CustomErrorHandler.BadRequest("Product already exists");
        }

        await Product.create({name, description, price, aksiya, image_url, brandId, categoryId, chegirma});

        res.status(201).json({ message: "Product added" });
    } catch (error: any) {
        next(error);
    }
}

export const getOneProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params
        const newId = Number(id as string)
        const foundedProduct = await Product.findByPk(newId)
          if(!foundedProduct){
            throw CustomErrorHandler.NotFound("Product not found")
        }
        res.status(200).json(foundedProduct)
    } catch (error: any) {
        next(error)
    }
}

export const updateProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params;
        const {name, description, price, aksiya, image_url, brandId, categoryId, chegirma} = req.body as UpdateProductDto
        const newId = Number(id as string);
        const foundedProduct = await Product.findByPk(newId);
        if(!foundedProduct){
            throw CustomErrorHandler.NotFound("Product not found");
        }

        await foundedProduct.update(req.body as UpdateProductDto);

        res.status(200).json({ message: "Product updated" });
    } catch (error: any) {
        next(error);
    }
};


export const deleteProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
           const {id} = req.params

        const newId = Number(id as string)
        const foundedProduct = await Product.findByPk(newId)
        if(!foundedProduct){
            throw CustomErrorHandler.NotFound("Product not found")
        }
        await Product.destroy({where: {id: newId}})
        res.status(200).json({
            message: "Product deleted"
        })
    } catch (error: any) {
        next(error)
    }
}