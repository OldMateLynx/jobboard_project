class SavedPosting < ApplicationRecord
  belongs_to :user
  belongs_to :posting

  validates :posting_id, uniqueness: { scope: :user_id }
end
