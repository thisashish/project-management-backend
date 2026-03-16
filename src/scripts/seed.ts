import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import Project from '../models/Project';
import Task from '../models/Task';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});


    const user = new User({
      email: 'test@example.com',
      password: 'Test@123'
    });
    await user.save();
    console.log('Test user created');

    const projects = [
      {
        title: 'E-commerce Website',
        description: 'Build a full-stack e-commerce platform with React and Node.js',
        status: 'active',
        user: user._id
      },
      {
        title: 'Mobile App Development',
        description: 'Create a fitness tracking mobile application',
        status: 'active',
        user: user._id
      }
    ];

    const createdProjects = await Project.insertMany(projects);
    console.log('Projects created');

    const tasks = [];
    for (const project of createdProjects) {
      tasks.push(
        {
          title: 'Setup project structure',
          description: 'Initialize the project and create folder structure',
          status: 'done',
          dueDate: new Date('2024-01-15'),
          project: project._id
        },
        {
          title: 'Implement authentication',
          description: 'Add user login and registration functionality',
          status: 'in-progress',
          dueDate: new Date('2024-01-20'),
          project: project._id
        },
        {
          title: 'Create database schema',
          description: 'Design and implement MongoDB schemas',
          status: 'todo',
          dueDate: new Date('2024-01-25'),
          project: project._id
        }
      );
    }

    await Task.insertMany(tasks);
    console.log('Tasks created');

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();