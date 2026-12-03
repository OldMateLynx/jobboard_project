require "test_helper"

class LogoutTest < ActionDispatch::IntegrationTest
  setup do
    @user = User.create!(email: "logout-test@example.com", password: "password123")
  end

  def log_in
    post "/session", params: { email: @user.email, password: "password123" }, as: :json
    assert_response :ok
    cookies[:auth_token]
  end

  test "logout revokes the token server-side and clears the cookie" do
    stolen_cookie = log_in
    get "/me"
    assert_response :ok

    delete "/session"
    assert_response :no_content
    assert_equal 1, JwtDenylist.count
    assert_includes response.headers["Set-Cookie"].to_s, "auth_token=;"

    get "/me"
    assert_response :unauthorized

    # Replaying a copy of the old cookie must not work either.
    cookies[:auth_token] = stolen_cookie
    get "/me"
    assert_response :unauthorized
  end

  test "logging out one session leaves other sessions valid" do
    other_session = open_session
    other_session.post "/session", params: { email: @user.email, password: "password123" }, as: :json

    log_in
    delete "/session"

    other_session.get "/me"
    assert_equal 200, other_session.response.status
  end

  test "logout succeeds without a valid token" do
    delete "/session"
    assert_response :no_content

    cookies[:auth_token] = "garbage"
    delete "/session"
    assert_response :no_content
    assert_equal 0, JwtDenylist.count
  end

  test "tokens without a jti are rejected" do
    legacy = JWT.encode({ user_id: @user.id, exp: 1.hour.from_now.to_i }, JsonWebToken::SECRET_KEY, "HS256")
    assert_nil JsonWebToken.decode(legacy)
  end

  test "expired denylist rows are pruned on revoke" do
    JwtDenylist.create!(jti: "old", exp: 1.hour.ago)
    token = JsonWebToken.encode(user_id: @user.id)
    JsonWebToken.revoke(token)
    assert_not JwtDenylist.exists?(jti: "old")
    assert_equal 1, JwtDenylist.count
  end
end
