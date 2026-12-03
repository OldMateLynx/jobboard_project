# Stores the IDs (jti) of JWTs that have been revoked (e.g. on logout) so they
# can't be reused even though their signature and expiry are still valid.
# Only the random jti is stored — never the token itself.
class JwtDenylist < ApplicationRecord
  validates :jti, presence: true, uniqueness: true
  validates :exp, presence: true

  def self.revoked?(jti)
    exists?(jti: jti)
  end

  def self.revoke!(jti, exp)
    # Expired tokens are rejected by the exp check anyway, so their rows are
    # dead weight — prune them opportunistically.
    where(exp: ...Time.current).delete_all
    upsert({ jti: jti, exp: Time.at(exp.to_i) }, unique_by: :jti)
  end
end
