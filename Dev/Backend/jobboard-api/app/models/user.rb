class User < ApplicationRecord
    has_secure_password

    has_many :saved_postings, dependent: :destroy
    has_many :saved, through: :saved_postings, source: :posting

    before_save { self.email = email.downcase.strip }

    validates :email, presence: true,
                     uniqueness: { case_sensitive: false },
                     format: { with: /\A[^@\s]+@[^@\s]+\.[^@\s]+\z/ }
    validates :password, length: { minimum: 8 }, allow_nil: true
end
