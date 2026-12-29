WALKTHROUGH — JWT Algorithm Confusion Lab (CODE213)

- This is a template describing the attack flow for the mandated 2-network architecture (attacker → proxy/entry-point → app → db) using the classic RS256 → HS256 algorithm confusion vulnerability. Replace every placeholder once Role 1 (compose/network), Role 2 (vulnerable app) and Role 3 (attacker box) have finished their parts, and re-run every step for real from inside the attacker SSH session before submission — exact commands and real output must be captured at that point, not left as description.

0. Lab topology recap
attacker — Alpine/Debian-slim, SSH only, attached to attack-net only.
proxy (entry-point) — on attack-net + internal-net, publishes 0 host ports.
app — issues/verifies JWTs, internal-net only.
db — stores the CODE213{...} flag, internal-net only.
1. Connect via SSH

The player connects from the host to the attacker container over SSH, on the single published localhost port. This lands them inside a minimal shell with only the tools needed to run the attack.

2. Confirm network segmentation

From inside attacker, a direct attempt to reach app or db (by name or by their internal port) fails, because attacker sits on attack-net only. Reaching the proxy service succeeds, since proxy is the one container bridging both networks. This proves the entire attack has to be routed through the entry point — there is no direct path to the backend.

3. Recon on the app through the proxy

The player explores what proxy exposes: the login flow, and any place where the app's RS256 public key is discoverable — for example a JWKS-style endpoint, a .pem file left reachable, a verbose error message, or a leftover backup/config file. This public key is not secret by design (that's the whole point of asymmetric signing), but it becomes dangerous here because of how the app later uses it.

A normal login also returns a legitimate JWT, which the player keeps for the next step.

If Role 2 hasn't made the key discoverable yet, that's the bug to seed: without a way to obtain the public key, there's no vulnerability to walk through.

4. Inspect the legitimate token

A JWT is three base64url-encoded parts separated by dots: a header, a payload, and a signature. Decoding the header shows the algorithm the app normally uses — RS256 — and decoding the payload shows the claims it trusts, such as the username and a role like player.

5. Forge an admin token (RS256 → HS256 confusion)

The vulnerability: the app's verification logic accepts a token signed with either RS256 or HS256, and in both cases checks the signature against the same key material — the RS256 public key. RS256 is asymmetric (sign with a private key, verify with the public key), while HS256 is symmetric (same secret used to sign and verify). If the verifier doesn't pin the algorithm itself and instead trusts the alg field written inside the incoming token, an attacker can:

Take the public key they obtained in step 3.
Build a new token whose header says alg: HS256 and whose payload claims an elevated role (e.g. role: admin).
Sign that token with HMAC-SHA256, using the public key's raw bytes as the HMAC secret.

When the app verifies this token, it uses the same public key — but now as an HMAC secret instead of an RSA public key — and the forged signature checks out, because mathematically that's exactly what HMAC verification with that "secret" produces.

6. Use the forged token against the protected endpoint

The player presents the forged token (as a bearer token) to an admin-only endpoint behind proxy. The app decodes it, sees role: admin, and grants access it should never have granted to a regular user.

7. Capture the flag

The admin-only endpoint returns the hidden flag, in the form CODE213{...}.

8. Root cause

app verifies incoming JWTs by trusting the alg field embedded in the token instead of pinning a single expected algorithm server-side, and it reuses the RS256 public key as if it could also safely serve as an HMAC secret. Since the public key is not secret, anyone who can read it can forge arbitrarily-signed tokens.

9. Remediation (goes in README.md "How to Fix")
Pin the expected algorithm explicitly on the server side — never let the token's own header decide which verification method is used.
Keep symmetric and asymmetric verification paths fully separate, so a public key can never double as an HMAC secret.
Don't expose the signing/verification public key on an unauthenticated endpoint unless it is genuinely meant to be public, and even then keep algorithm pinning in place regardless.
Validate standard claims (expiry, issuer, audience) and reject tokens missing them
