package dto

import (
	"time"
)

type User struct {
	ID           string `gorm:"primaryKey"`
	Name         string
	Role         Role
	Email        string `gorm:"unique;not null"`
	HashPassword string `gorm:"not null"`
	BirthDate    *string
	PhoneNumber  *string `gorm:"size:10"`
	CreatedAt    time.Time
	UpdatedAt    time.Time
}

type Role string

const (
	RoleMember Role = "MEMBER"
	RoleAdmin  Role = "ADMIN"
)

type RequestUser struct {
	Name            string  `json:"name"`
	Email           string  `json:"email"`
	Password        string  `json:"password"`
	ConfirmPassword string  `json:"confirm_password"`
	BirthDate       *string `json:"birth_date"`
	PhoneNumber     *string `json:"phone_number"`
}

type LoginUser struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type ResponseUser struct{}
