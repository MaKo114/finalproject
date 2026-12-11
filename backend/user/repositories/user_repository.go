package repositories

import "github.com/MaKo114/ROASTS/user/dto"

type UserRepository interface {
	GetUserByID(id string) (*dto.User, error)
	GetUserByEmail(email string) (*dto.User, error)
	Create(u *dto.User) error
	Update(u dto.User, id string) error
	Delete(id string) error
}
