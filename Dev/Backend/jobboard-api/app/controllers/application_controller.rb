# app/controllers/application_controller.rb
class ApplicationController < ActionController::API
  include ActionController::Cookies
  before_action :authenticate_user!

  private

  def load_current_user
    token = cookies.encrypted[:auth_token]
    decoded = token && JsonWebToken.decode(token)
    @current_user = decoded && User.find_by(id: decoded[:user_id])
  end

  def authenticate_user!
    load_current_user
    render json: { error: "Not authorized" }, status: :unauthorized unless @current_user
  end

  def current_user
    @current_user
  end

  # Shared by set & delete — a browser only removes a cookie when the delete
  # Set-Cookie matches the original's path/SameSite/Secure attributes.
  def auth_cookie_options
    {
      httponly: true,
      secure: Rails.env.production?,
      same_site: Rails.env.production? ? :none : :lax,
      path: "/"
    }
  end

  def set_auth_cookie(user)
    cookies.encrypted[:auth_token] = auth_cookie_options.merge(
      value: JsonWebToken.encode(user_id: user.id),
      expires: 24.hours.from_now
    )
  end

  def clear_auth_cookie
    cookies.delete(:auth_token, auth_cookie_options)
  end
end
