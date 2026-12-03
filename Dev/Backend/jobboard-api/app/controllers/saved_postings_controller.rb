class SavedPostingsController < ApplicationController

    def index
        render json: current_user.saved.includes(:company).as_json(include: {company: {only: [:id, :name, :website]}})
    end

    def create
        saved = current_user.saved_postings.find_or_create_by(posting_id: params[:posting_id])
        if saved.persisted?
            render json: { posting_id: saved.posting_id }, status: :created
        else
            render json: { errors: saved.errors.full_messages }, status: :unprocessable_entity
        end
    end

    def destroy
        current_user.saved_postings.find_by!(posting_id: params[:id]).destroy
        head :no_content
    end
    
end