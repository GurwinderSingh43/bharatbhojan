import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import connectDB from '../config/db';
import Recipe from '../models/Recipe';
import User from '../models/User';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        // Wipe existing development records
        await Recipe.deleteMany();
        
        // Ensure Admin user
        let adminUser = await User.findOne({ email: 'admin@bharatbhojan.com' });
        if (!adminUser) {
            adminUser = await User.create({
                name: 'Seed Admin',
                email: 'admin@bharatbhojan.com',
                password: 'password_seed123',
                role: 'admin'
            });
        }

        // Read recipes dataset (up two levels from src/seeder/seed.ts -> src -> backend -> bharat bhojan -> dataset)
        const dataPath = path.join(__dirname, '../../../dataset/recipes.json');
        
        if (!fs.existsSync(dataPath)) {
            console.error('Data path does not exist:', dataPath);
            process.exit(1);
        }

        const rawData = fs.readFileSync(dataPath, 'utf8');
        const recipes = JSON.parse(rawData);

        // Map recipes to DB schema
        const recipesToInsert = recipes.map((r: any) => {
            return {
                user: adminUser?._id,
                title: r.title,
                description: r.culturalStory || r.title,
                culturalStory: r.culturalStory,
                ingredients: r.ingredients.map((ing: string) => ({ name: ing, quantity: "To Taste / As needed" })),
                steps: r.steps,
                images: [r.image], 
                videoUrl: r.video,
                state: r.state,
                cuisineType: r.cuisineType,
                festival: r.festival, 
                prepTime: parseInt(r.prepTime.replace(/\D/g,'')) || 0,
                cookTime: parseInt(r.cookTime.replace(/\D/g,'')) || 0,
                ratings: r.rating || 0,
                numReviews: 1
            };
        });

        await Recipe.insertMany(recipesToInsert);

        console.log(`Seeded ${recipesToInsert.length} authentic recipes successfully!`);
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

seedData();
