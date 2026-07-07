class Post < ApplicationRecord
  validates :author_name, presence: true, length: { maximum: 60 }
  validates :title, presence: true, length: { maximum: 120 }
  validates :body, presence: true, length: { maximum: 2_000 }
end
