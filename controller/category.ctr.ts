import type { NextFunction, Request, Response } from "express";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { Category } from "../model/category.model.js";
import type { CreateCategoryDto, UpdateCategoryDto } from "../dto/category.dto.js";



export const getAllCategory = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const categories = await Category.findAll()
        res.status(200).json(categories)
    } catch (error: any) {
        next(error)
    }
}

export const addCategory = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {name, country} = req.body as CreateCategoryDto
        const existingCategory = await Category.findOne({where: {name: name}})
        if(existingCategory){
            throw CustomErrorHandler.BadRequest("Category already exists")
        }
        await Category.create({name,country})
        res.status(201).json({
            message: "Added category"
        })
    } catch (error: any) {
        next(error)
    }
}

export const getOneCategory = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params
        const newId = Number(id as string)
        const foundedCategory = await Category.findByPk(newId)
          if(!foundedCategory){
            throw CustomErrorHandler.NotFound("Category not found")
        }
        res.status(200).json(foundedCategory)
    } catch (error: any) {
        next(error)
    }
}

export const updateCategory = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params
        const {name, country} = req.body as UpdateCategoryDto

        const newId = Number(id as string)
        const foundedCategory = await Category.findByPk(newId)
        if(!foundedCategory){
            throw CustomErrorHandler.NotFound("Category not found")
        }

        await foundedCategory.update({name, country}, {where: {id: newId}}) 
        res.status(200).json({
            message: "Category updated"
        })

    } catch (error: any) {
        next(error)
    }
}


export const deleteCategory = async(req: Request, res: Response, next: NextFunction) => {
    try {
           const {id} = req.params

        const newId = Number(id as string)
        const foundedCategory = await Category.findByPk(newId)
        if(!foundedCategory){
            throw CustomErrorHandler.NotFound("Category not found")
        }
        await Category.destroy({where: {id: newId}})
        res.status(200).json({
            message: "Category deleted"
        })
    } catch (error: any) {
        next(error)
    }
}


