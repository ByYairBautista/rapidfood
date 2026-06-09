import { FoodsService } from './foods.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
export declare class FoodsController {
    private readonly foodsService;
    constructor(foodsService: FoodsService);
    create(createFoodDto: CreateFoodDto): Promise<import("./entities/food.entity").Food>;
    findAll(): Promise<import("./entities/food.entity").Food[]>;
    findOne(id: number): Promise<import("./entities/food.entity").Food>;
    update(id: number, updateFoodDto: UpdateFoodDto): Promise<import("./entities/food.entity").Food>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
