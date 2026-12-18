package repositories

import (
	"errors"

	"github.com/MaKo114/ROASTS/user/dto"
	"gorm.io/gorm"
)

type userRepository struct {
	db *gorm.DB
}

func NewUserRepository(db *gorm.DB) UserRepository {
	return &userRepository{db: db}
}

func (r *userRepository) GetUserByID(id string) (*dto.User, error) {

	return nil, nil
}
func (r *userRepository) GetUserByEmail(email string) (*dto.User, error) {

	var user dto.User

	tx := r.db.Where("email = ?", email).First(&user)
	if tx.Error != nil {
		if errors.Is(tx.Error, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, tx.Error
	}

	return &user, nil
}

func (r *userRepository) Create(u *dto.User) error {

	tx := r.db.Create(u)
	if tx.Error != nil {
		return tx.Error
	}

	return nil
}

func (r *userRepository) Update(u dto.User, id string) error {
	return nil
}

func (r *userRepository) Delete(id string) error {
	return nil
}
