# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_03_000000) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "companies", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "name"
    t.datetime "updated_at", null: false
    t.string "website"
  end

  create_table "jwt_denylists", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.datetime "exp", null: false
    t.string "jti", null: false
    t.datetime "updated_at", null: false
    t.index ["exp"], name: "index_jwt_denylists_on_exp"
    t.index ["jti"], name: "index_jwt_denylists_on_jti", unique: true
  end

  create_table "postings", force: :cascade do |t|
    t.string "apply_url"
    t.bigint "company_id", null: false
    t.datetime "created_at", null: false
    t.text "description"
    t.string "location"
    t.string "title"
    t.datetime "updated_at", null: false
    t.index ["company_id"], name: "index_postings_on_company_id"
  end

  create_table "saved_postings", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "posting_id", null: false
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["posting_id"], name: "index_saved_postings_on_posting_id"
    t.index ["user_id", "posting_id"], name: "index_saved_postings_on_user_id_and_posting_id", unique: true
    t.index ["user_id"], name: "index_saved_postings_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "email"
    t.string "password_digest"
    t.datetime "updated_at", null: false
  end

  add_foreign_key "postings", "companies"
  add_foreign_key "saved_postings", "postings"
  add_foreign_key "saved_postings", "users"
end
