class SessionsController < ApplicationController
  # destroy must work even with an expired/invalid token so the client can
  # always get its cookie cleared.
  skip_before_action :authenticate_user!, only: [:create, :destroy]

  def create
    user = User.find_by(email: params[:email]&.downcase&.strip)

    if user&.authenticate(params[:password])
      set_auth_cookie(user)
      render json: { id: user.id, email: user.email }, status: :ok
    else
      render json: { error: "Invalid email or password" }, status: :unauthorized
    end
  end

  def destroy
    token = cookies.encrypted[:auth_token]
    JsonWebToken.revoke(token) if token
    clear_auth_cookie
    response.headers["Cache-Control"] = "no-store"
    head :no_content
  end

  def me
    response.headers["Cache-Control"] = "no-store"
    render json: { id: current_user.id, email: current_user.email }
  end
end
