class Posting < ApplicationRecord
  belongs_to :company
  has_many :saved_postings, dependent: :destroy
end
