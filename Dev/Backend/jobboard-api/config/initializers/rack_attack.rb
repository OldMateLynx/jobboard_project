class Rack::Attack
    throttle("logins/ip", limit: 5, period: 60.seconds) do |req|
        req.ip if req.path == "/session" && req.post?
    end
end