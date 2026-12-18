package handlers

import (
	"fmt"
	"os"
	"strings"
	"time"

	"github.com/MaKo114/ROASTS/user/dto"
	"github.com/MaKo114/ROASTS/user/services"
	"github.com/gofiber/fiber/v3"
	"github.com/golang-jwt/jwt/v5"
)

type UserHandler struct {
	userService services.UserService
}

func NewUserHandler(userService services.UserService) *UserHandler {
	return &UserHandler{userService: userService}
}

func AuthCheck(c fiber.Ctx) error {

	tokenstring := c.Cookies("roastsjwt")

	secret := os.Getenv("SECRETKEY")

	token, err := jwt.Parse(tokenstring, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return []byte(secret), nil
	})

	if err != nil || !token.Valid {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"message": "invalid or expired token",
		})
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"message": "invalid token claims",
		})
	}

	if claims["role"] != dto.RoleAdmin {
		return c.Status(fiber.ErrForbidden.Code).JSON(fiber.Map{"message": "Forbidden"})
	}

	return c.Next()
}

func (h *UserHandler) Register(c fiber.Ctx) error {

	var userData dto.RequestUser

	err := c.Bind().Body(&userData)
	if err != nil {
		return c.SendStatus(400)
	}

	userData.Email = strings.TrimSpace(userData.Email)

	if len(userData.Password) < 8 {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"message": "password must be least 8 characters"})
	}
	if (userData.Password) != (userData.ConfirmPassword) {
		fmt.Println("password", userData.Password, "confirm_password", userData.ConfirmPassword)
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"message": "password not match"})
	}

	err = h.userService.Register(userData)
	if err != nil {
		fmt.Println(err)
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"message": "internal server error"})
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{"message": "user created"})
}

func (h *UserHandler) Login(c fiber.Ctx) error {

	var userData dto.LoginUser

	err := c.Bind().Body(&userData)
	if err != nil {
		return c.Status(fiber.ErrBadRequest.Code).JSON(fiber.Map{"message": err.Error()})
	}

	if !(len(userData.Password) >= 8) {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"message": "password must be at least 8 characters"})
	}

	tokenString, err := h.userService.Login(userData)
	if err != nil {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{"message": err.Error()})
	}

	c.Cookie(&fiber.Cookie{
		Name:     "roastsjwt",
		Value:    tokenString,
		Path:     "/",
		Expires:  time.Now().Add(72 * time.Hour),
		HTTPOnly: true,
		SameSite: fiber.CookieSameSiteLaxMode,
		Secure:   false,
	})

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"message": "login successful",
		"token":   tokenString,
	})
}
