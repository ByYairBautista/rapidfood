import { FoodsService } from './foods.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
export declare class FoodsController {
    private readonly foodsService;
    constructor(foodsService: FoodsService);
    create(createFoodDto: CreateFoodDto): Promise<import("./entities/food.entity").Food>;
    findAll(): Promise<import("./entities/food.entity").Food[]>;
    findOne(id: string): Promise<import("./entities/food.entity").Food | null>;
    update(id: string, updateFoodDto: UpdateFoodDto): string;
    remove(id: string): string;
}
