## What is a JWT?

A **JWT** (*JSON Web Token*) is a token format used to pass authentication
information between a client and a server, in a compact and verifiable way.
It's widely used for web APIs, as an alternative to classic server-side
sessions.

A JWT is a string made up of **three parts**, separated by dots (`.`):

```
header.payload.signature
```

### 1. Header

Base64-encoded, it usually contains the signing algorithm being used:

```json
{
  "alg": "RS256",
  "typ": "JWT"
}
```

### 2. Payload

The token's data (also called *claims*): user ID, role, expiration date,
etc. Base64-encoded, **but not encrypted** — anyone can read it without
the key.

```json
{
  "username": "alice",
  "role": "user",
  "exp": 1777777777
}
```

### 3. Signature

Computed from the header and payload using a key known to the server. This
is what guarantees the token hasn't been tampered with. Two algorithm
families exist:

- **Symmetric (e.g. HS256)**: a single shared secret key is used both to
  sign and to verify.
- **Asymmetric (e.g. RS256)**: a **private** key signs the token, and a
  **public** key (which can safely be shared) is used only to verify it.

### Why this matters for this lab

This project's vulnerability (*algorithm confusion*) exploits the fact
that some implementations read the algorithm (`alg`) straight from the
header of the token sent by the client, instead of enforcing a fixed
algorithm server-side. If the server accepts `HS256` while it normally
uses `RS256`, an attacker who knows the **public** key (supposedly safe to
share) can use it as the HMAC secret to sign a forged token — for example
with `"role": "admin"` — and the server will validate it as genuine.

**Remediation:** the server must always explicitly enforce the expected
algorithm (`algorithms=["RS256"]` on verification) and never trust the
`alg` value supplied by the client.