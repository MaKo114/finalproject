package main

import (
	"log"
	"os"

	"github.com/MaKo114/ROASTS/user/dto"
	"github.com/MaKo114/ROASTS/user/handlers"
	"github.com/MaKo114/ROASTS/user/repositories"
	"github.com/MaKo114/ROASTS/user/services"
	"github.com/gofiber/fiber/v3"
	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func main() {

	if err := godotenv.Load(".env"); err != nil {
		log.Fatal(err)
	}

	dsn := os.Getenv("DATABASE_URL")

	dial := postgres.Open(dsn)

	db, err := gorm.Open(dial, &gorm.Config{
		DryRun: false,
	})
	if err != nil {
		log.Fatal(err)
	}

	if err := db.AutoMigrate(&dto.User{}); err != nil {
		log.Fatal(err)
	}

	app := fiber.New()

	userRepo := repositories.NewUserRepository(db)
	userService := services.NewUserService(userRepo)
	userHandler := handlers.NewUserHandler(userService)

	// api := app.Group("/api", handlers.AuthCheck)
	app.Post("/register", userHandler.Register)
	app.Post("/login", userHandler.Login)

	app.Listen(":8080")

}
