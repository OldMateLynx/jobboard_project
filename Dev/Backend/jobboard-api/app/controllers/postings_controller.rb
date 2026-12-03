class PostingsController < ApplicationController
  skip_before_action :authenticate_user!, only: [:index]
  before_action :load_current_user, only: [:index]

  def index
    postings = Posting.all.includes(:company)
    saved_ids = current_user ? current_user.saved_postings.pluck(:posting_id).to_set : Set.new

    render json: postings.map{ |posting|
      posting.as_json(include: { company: { only: [:id, :name, :website]}}).merge("saved" => saved_ids.include?(posting.id))
    }
  end
  
end