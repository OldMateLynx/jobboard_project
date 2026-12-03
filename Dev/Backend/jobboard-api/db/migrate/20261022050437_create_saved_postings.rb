class CreateSavedPostings < ActiveRecord::Migration[8.1]
  def change
    create_table :saved_postings do |t|
      t.references :user, null: false, foreign_key: true
      t.references :posting, null: false, foreign_key: true

      t.timestamps
    end

    add_index :saved_postings, [:user_id, :posting_id], unique: true
  end
end
