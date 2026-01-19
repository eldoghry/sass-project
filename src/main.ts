import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT ?? 3001;

  await app.listen(PORT, '127.0.0.1', () => {
    console.log(`App running on: http://localhost:${PORT}`);
    console.log(`Current Node_env:(${process.env.NODE_ENV})`);
  });
}
bootstrap();
