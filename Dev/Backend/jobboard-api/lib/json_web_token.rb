class JsonWebToken
    SECRET_KEY = Rails.application.credentials.secret_key_base
    ALGORITHM = "HS256".freeze
    DECODE_OPTIONS = { algorithm: ALGORITHM, required_claims: %w[exp jti] }.freeze

    def self.encode(payload, exp = 24.hours.from_now)
        payload = payload.merge(exp: exp.to_i, jti: SecureRandom.uuid)
        JWT.encode(payload, SECRET_KEY, ALGORITHM)
    end

    # Returns the claims hash, or nil if the token is malformed, tampered with,
    # expired, missing required claims, or has been revoked via logout.
    def self.decode(token)
        claims = verify(token)
        return nil if claims.nil? || JwtDenylist.revoked?(claims[:jti])
        claims
    end

    # Permanently invalidates a token server-side. A no-op for tokens that are
    # already invalid/expired/revoked.
    def self.revoke(token)
        claims = verify(token)
        JwtDenylist.revoke!(claims[:jti], claims[:exp]) if claims
    end

    def self.verify(token)
        decoded = JWT.decode(token, SECRET_KEY, true, DECODE_OPTIONS)[0]
        HashWithIndifferentAccess.new(decoded)
    rescue JWT::DecodeError
        # ExpiredSignature, MissingRequiredClaim, VerificationError etc. all inherit from DecodeError
        nil
    end
    private_class_method :verify
end
