package services

import (
	"errors"
	"os"
	"time"

	"github.com/MaKo114/ROASTS/user/dto"
	"github.com/MaKo114/ROASTS/user/repositories"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"golang.org/x/crypto/bcrypt"
)

type UserService interface {
	FindUserByID(userID string) (*dto.ResponseUser, error)
	Register(u dto.RequestUser) error
	Login(u dto.LoginUser) (string, error)
	UpdateUser(userID string, u dto.RequestUser) error
	DeleteUser(userID string) error
}

type userService struct {
	userRepo repositories.UserRepository
}

func NewUserService(userRepo repositories.UserRepository) UserService {
	return &userService{userRepo: userRepo}
}

func (s *userService) FindUserByID(userID string) (*dto.ResponseUser, error) {
	return nil, nil
}

func (s *userService) Register(u dto.RequestUser) error {

	isEmailExist, err := s.userRepo.GetUserByEmail(u.Email)
	if err != nil {
		return err
	}

	if isEmailExist != nil {
		return errors.New("This email is already exist")
	}

	hashPassword, err := bcrypt.GenerateFromPassword([]byte(u.Password), 12)
	if err != nil {
		return err
	}

	user := dto.User{
		ID:           uuid.NewString(),
		Name:         u.Name,
		Role:         dto.RoleMember,
		Email:        u.Email,
		HashPassword: string(hashPassword),
		BirthDate:    u.BirthDate,
		PhoneNumber:  u.PhoneNumber,
		CreatedAt:    time.Now(),
		UpdatedAt:    time.Now(),
	}

	err = s.userRepo.Create(&user)
	if err != nil {
		return err
	}

	return nil
}

func (s *userService) Login(u dto.LoginUser) (string, error) {

	secret := os.Getenv("SECRETKEY")
	if secret == "" {
		return "", errors.New("missing signing secret key")
	}

	user, err := s.userRepo.GetUserByEmail(u.Email)
	if err != nil || user == nil {
		return "", errors.New("invalid email or password")
	}

	err = bcrypt.CompareHashAndPassword([]byte(user.HashPassword), []byte(u.Password))
	if err != nil {
		return "", errors.New("invalid email or password")
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": user.ID,
		"role":    user.Role,
		"exp":     time.Now().Add(24 * time.Hour).Unix(),
	})

	tokenString, err := token.SignedString([]byte(secret))
	if err != nil {
		return "", err
	}

	return tokenString, nil
}

func (s *userService) UpdateUser(userID string, u dto.RequestUser) error {
	return nil
}

func (s *userService) DeleteUser(userID string) error {
	return nil
}
