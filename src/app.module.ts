import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { LoggerModule } from "nestjs-pino";
import { ServeStaticModule } from "@nestjs/serve-static";
import { join } from "path";
// Импорт бизнес-модулей
import { appConfig } from "./config/configuration";
import { DatabaseModule } from "./database/database.module";
import { UserModule } from "./modules/user/user.module";
import { BotModule } from "./modules/bot/bot.module";
import { TrainingModule } from "./modules/training/training.module";
import { StatisticsModule } from "./modules/statistics/statistics.module";

const globalConfig = appConfig();

@Module({
  imports: [
    // 1. Конфигурация (.env)
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
      load: [appConfig],
    }),

    LoggerModule.forRoot({
      pinoHttp: globalConfig.logging,
    }),
    ServeStaticModule.forRoot(
      {
        rootPath: join(process.cwd(), "dist", "public", "main"),
        serveRoot: "/",
        exclude: ["/api/*path"],
      },
      {
        rootPath: join(process.cwd(), "dist", "public", "stat"),
        serveRoot: "/stat", // Второе приложение по пути /stats
      },
    ),
    BotModule,
    DatabaseModule,

    UserModule,
    TrainingModule,
    StatisticsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
