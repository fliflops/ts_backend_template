import dotenv from 'dotenv';

dotenv.config();

export default {
    rabbitmq: {
        url: `amqp://${process.env.RABBITMQ_USER}:${process.env.RABBITMQ_PASS}@${process.env.RABBITMQ_HOST}:${process.env.RABBITMQ_PORT}`
    }   
}