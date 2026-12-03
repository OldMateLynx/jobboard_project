class CreatePostings < ActiveRecord::Migration[8.1]
  def change
    create_table :postings do |t|
      t.string :title
      t.text :description
      t.string :location
      t.string :apply_url
      t.references :company, null: false, foreign_key: true

      t.timestamps
    end
  end
end
