class HealthController < ApplicationController
  def check
    render json: { status: "ok", message: "Rails is alive" }
  end
end