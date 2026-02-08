import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { Category } from "../model/category.model.js";
Category.sync({ force: false });
export const getAllCategory = async (req, res, next) => {
    try {
        const categories = await Category.findAll();
        res.status(200).json(categories);
    }
    catch (error) {
        next(error);
    }
};
export const addCategory = async (req, res, next) => {
    try {
        const { name } = req.body;
        const existingCategory = await Category.findOne({ where: { name } });
        if (existingCategory) {
            throw CustomErrorHandler.BadRequest("Category already exists");
        }
        await Category.create({ name });
        res.status(201).json({
            message: "Category added"
        });
    }
    catch (error) {
        next(error);
    }
};
export const getOneCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newId = Number(id);
        const foundedCategory = await Category.findByPk(newId);
        if (!foundedCategory) {
            throw CustomErrorHandler.NotFound("Category not found");
        }
        res.status(200).json(foundedCategory);
    }
    catch (error) {
        next(error);
    }
};
export const updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const newId = Number(id);
        if (isNaN(newId)) {
            throw CustomErrorHandler.BadRequest("Invalid category id");
        }
        const foundedCategory = await Category.findByPk(newId);
        if (!foundedCategory) {
            throw CustomErrorHandler.NotFound("Category not found");
        }
        await foundedCategory.update({ name });
        res.status(200).json({
            message: "Category updated"
        });
    }
    catch (error) {
        next(error);
    }
};
export const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newId = Number(id);
        const foundedCategory = await Category.findByPk(newId);
        if (!foundedCategory) {
            throw CustomErrorHandler.NotFound("Category not found");
        }
        await Category.destroy({ where: { id: newId } });
        res.status(200).json({
            message: "Category deleted"
        });
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=category.ctr.js.map