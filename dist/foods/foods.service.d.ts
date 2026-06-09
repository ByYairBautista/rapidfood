import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
import { Food } from './entities/food.entity';
import { Repository } from 'typeorm';
export declare class FoodsService {
    private foodRepository;
    constructor(foodRepository: Repository<Food>);
    create(createFoodDto: CreateFoodDto): Promise<Food>;
    findAll(): Promise<Food[]>;
    findOne(id: number): Promise<Food | null>;
    update(id: number, updateFoodDto: UpdateFoodDto): string;
    remove(id: number): string;
}
