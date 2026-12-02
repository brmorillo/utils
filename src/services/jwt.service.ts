import * as jwt from 'jsonwebtoken';
import { BaseError, ValidationError } from '../errors';

export class JWTUtils {
  /**
   * Generates a JWT token.
   * @param {object} params - The parameters for the method.
   * @param {object} params.payload - The data to be encoded in the token.
   * @param {string} params.secretKey - The secret key used to sign the token.
   * @param {object} [params.options] - Optional JWT sign options.
   * @param {string | number} [params.options.expiresIn] - Expiration time for the token (e.g., '1h', '7d', 3600).
   * @param {string} [params.options.issuer] - The issuer of the token.
   * @param {string} [params.options.audience] - The audience of the token.
   * @param {string} [params.options.subject] - The subject of the token.
   * @returns {string} The generated JWT token.
   * @throws {Error} If token generation fails.
   * @remarks
   * When `options.expiresIn` is not supplied, the token defaults to a `'1h'`
   * expiry. The signing algorithm is pinned to `'HS256'` unless explicitly
   * overridden via `options.algorithm`.
   * @example
   * const token = JWTUtils.generate({
   *   payload: { userId: '123', role: 'admin' },
   *   secretKey: 'your-secret-key',
   *   options: { expiresIn: '1h' }
   * });
   */
  public static generate({
    payload,
    secretKey,
    options = {},
  }: {
    payload: object;
    secretKey: string;
    options?: jwt.SignOptions;
  }): string {
    if (!payload || typeof payload !== 'object') {
      throw new ValidationError('Invalid payload: must be a non-empty object.');
    }

    if (!secretKey || typeof secretKey !== 'string') {
      throw new ValidationError(
        'Invalid secretKey: must be a non-empty string.',
      );
    }

    try {
      // Default to a 1h expiry and pin HS256 unless the caller overrides them.
      const signOptions: jwt.SignOptions = {
        expiresIn: '1h',
        algorithm: 'HS256',
        ...options,
      };

      // jsonwebtoken rejects `expiresIn` when the payload already carries an
      // `exp` claim, and also rejects an explicit `expiresIn: undefined`. Drop
      // the key in those cases so callers can opt out of the default expiry.
      if (
        signOptions.expiresIn === undefined ||
        (typeof payload === 'object' && 'exp' in payload)
      ) {
        delete signOptions.expiresIn;
      }

      return jwt.sign(payload, secretKey, signOptions);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      throw new BaseError(
        `Failed to generate JWT token: ${errorMessage}`,
        'JWT_ERROR',
        undefined,
        undefined,
        {
          cause: error,
        },
      );
    }
  }

  /**
   * Verifies a JWT token.
   * @param {object} params - The parameters for the method.
   * @param {string} params.token - The JWT token to verify.
   * @param {string} params.secretKey - The secret key used to verify the token.
   * @param {object} [params.options] - Optional JWT verify options.
   * @param {string | string[]} [params.options.issuer] - The required issuer of the token.
   * @param {string | string[]} [params.options.audience] - The required audience of the token.
   * @param {string} [params.options.subject] - The required subject of the token.
   * @returns {object} The decoded token payload if verification succeeds.
   * @throws {Error} If token verification fails.
   * @remarks
   * Verification enforces an algorithms allowlist. By default only `'HS256'`
   * is accepted; callers may widen the list via `options.algorithms`, but the
   * insecure `'none'` algorithm is always stripped and rejected.
   * @example
   * const decoded = JWTUtils.verify({
   *   token: 'your-jwt-token',
   *   secretKey: 'your-secret-key'
   * });
   * console.log(decoded.userId); // '123'
   */
  public static verify({
    token,
    secretKey,
    options = {},
  }: {
    token: string;
    secretKey: string;
    options?: jwt.VerifyOptions;
  }): object {
    if (!token || typeof token !== 'string') {
      throw new ValidationError('Invalid token: must be a non-empty string.');
    }

    if (!secretKey || typeof secretKey !== 'string') {
      throw new ValidationError(
        'Invalid secretKey: must be a non-empty string.',
      );
    }

    try {
      // Enforce an algorithms allowlist; default to HS256 and never allow 'none'.
      const algorithms = (options.algorithms ?? ['HS256']).filter(
        alg => alg.toLowerCase() !== 'none',
      ) as jwt.Algorithm[];
      return jwt.verify(token, secretKey, {
        ...options,
        algorithms,
      }) as object;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      throw new BaseError(
        `Failed to verify JWT token: ${errorMessage}`,
        'JWT_ERROR',
        undefined,
        undefined,
        {
          cause: error,
        },
      );
    }
  }

  /**
   * Decodes a JWT token without verifying its signature.
   *
   * @remarks
   * ⚠️ SECURITY WARNING: `decode()` does NOT verify the token signature. The
   * returned payload is UNTRUSTED and may have been forged or tampered with.
   * Never make authentication or authorization decisions based on its output.
   * Use {@link JWTUtils.verify} whenever the payload must be trusted.
   * @param {object} params - The parameters for the method.
   * @param {string} params.token - The JWT token to decode.
   * @param {boolean} [params.complete=false] - If true, returns the decoded header and payload; otherwise, returns only the payload.
   * @returns {object} The decoded token payload (or complete token if complete=true).
   * @throws {Error} If token decoding fails.
   * @example
   * const decoded = JWTUtils.decode({
   *   token: 'your-jwt-token'
   * });
   * console.log(decoded.userId); // '123'
   *
   * const decodedComplete = JWTUtils.decode({
   *   token: 'your-jwt-token',
   *   complete: true
   * });
   * console.log(decodedComplete.header); // { alg: 'HS256', typ: 'JWT' }
   * console.log(decodedComplete.payload); // { userId: '123', ... }
   */
  public static decode({
    token,
    complete = false,
  }: {
    token: string;
    complete?: boolean;
  }): object {
    if (!token || typeof token !== 'string') {
      throw new ValidationError('Invalid token: must be a non-empty string.');
    }

    try {
      const decoded = jwt.decode(token, { complete }) as object;
      if (!decoded) {
        throw new BaseError('Invalid token format.', 'JWT_ERROR');
      }
      return decoded;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      throw new BaseError(
        `Failed to decode JWT token: ${errorMessage}`,
        'JWT_ERROR',
        undefined,
        undefined,
        {
          cause: error,
        },
      );
    }
  }

  /**
   * Refreshes a JWT token by generating a new one with the same payload and updated expiration.
   * @param {object} params - The parameters for the method.
   * @param {string} params.token - The JWT token to refresh.
   * @param {string} params.secretKey - The secret key used to verify the old token and sign the new one.
   * @param {object} [params.options] - Optional JWT sign options for the new token.
   * @param {string | number} [params.options.expiresIn] - Expiration time for the new token (e.g., '1h', '7d', 3600).
   * @returns {string} The new JWT token.
   * @throws {Error} If token refresh fails.
   * @remarks
   * The old token's signature is verified (with `ignoreExpiration: true`) using
   * the same algorithms allowlist as {@link JWTUtils.verify} (default `'HS256'`,
   * never `'none'`).
   *
   * ⚠️ NOTE: `refresh()` does NOT consult any revocation/blocklist. A token that
   * has a valid signature will be refreshed even if it was logically revoked.
   * Callers requiring revocation must enforce it separately before refreshing.
   * @example
   * const newToken = JWTUtils.refresh({
   *   token: 'your-expired-token',
   *   secretKey: 'your-secret-key',
   *   options: { expiresIn: '1h' }
   * });
   */
  public static refresh({
    token,
    secretKey,
    options = {},
  }: {
    token: string;
    secretKey: string;
    options?: jwt.SignOptions;
  }): string {
    if (!token || typeof token !== 'string') {
      throw new ValidationError('Invalid token: must be a non-empty string.');
    }

    if (!secretKey || typeof secretKey !== 'string') {
      throw new ValidationError(
        'Invalid secretKey: must be a non-empty string.',
      );
    }

    try {
      // Force verification to ensure the token was valid (just expired),
      // enforcing the same algorithms allowlist (default HS256, never 'none').
      const verifyAlgorithms = (
        options.algorithm ? [options.algorithm] : ['HS256']
      ).filter(alg => alg.toLowerCase() !== 'none') as jwt.Algorithm[];
      const decoded = jwt.verify(token, secretKey, {
        ignoreExpiration: true,
        algorithms: verifyAlgorithms,
      }) as any;

      // Remove standard claims that should be regenerated
      const payload = { ...decoded };
      delete payload.iat;
      delete payload.exp;
      delete payload.nbf;
      delete payload.aud;
      delete payload.iss;
      delete payload.sub;

      // Generate a new token with the same payload
      return JWTUtils.generate({
        payload,
        secretKey,
        options,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      throw new BaseError(
        `Failed to refresh JWT token: ${errorMessage}`,
        'JWT_ERROR',
        undefined,
        undefined,
        {
          cause: error,
        },
      );
    }
  }

  /**
   * Checks if a JWT token is expired.
   *
   * @remarks
   * ⚠️ SECURITY WARNING: This reads the `exp` claim via `decode()` and does NOT
   * verify the token signature. The result is based on UNTRUSTED data and must
   * not be relied upon for security decisions.
   * @param {object} params - The parameters for the method.
   * @param {string} params.token - The JWT token to check.
   * @returns {boolean} `true` if the token is expired, otherwise `false`.
   * @throws {Error} If token parsing fails.
   * @example
   * const isExpired = JWTUtils.isExpired({
   *   token: 'your-jwt-token'
   * });
   * console.log(isExpired); // true or false
   */
  public static isExpired({ token }: { token: string }): boolean {
    if (!token || typeof token !== 'string') {
      throw new ValidationError('Invalid token: must be a non-empty string.');
    }

    try {
      const decoded = jwt.decode(token) as { exp?: number };
      if (!decoded || !decoded.exp) {
        throw new BaseError(
          'Invalid token or missing expiration claim.',
          'JWT_ERROR',
        );
      }

      // Compare expiration timestamp with current time
      const currentTimestamp = Math.floor(Date.now() / 1000);
      return decoded.exp < currentTimestamp;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      throw new BaseError(
        `Failed to check JWT token expiration: ${errorMessage}`,
        'JWT_ERROR',
        undefined,
        undefined,
        {
          cause: error,
        },
      );
    }
  }

  /**
   * Gets the remaining time until a JWT token expires.
   *
   * @remarks
   * ⚠️ SECURITY WARNING: This reads the `exp` claim via `decode()` and does NOT
   * verify the token signature. The result is based on UNTRUSTED data and must
   * not be relied upon for security decisions.
   * @param {object} params - The parameters for the method.
   * @param {string} params.token - The JWT token to check.
   * @returns {number} The remaining time in seconds until the token expires. Returns 0 if the token is already expired.
   * @throws {Error} If token parsing fails.
   * @example
   * const remainingSeconds = JWTUtils.getExpirationTime({
   *   token: 'your-jwt-token'
   * });
   * console.log(remainingSeconds); // e.g., 3600 for 1 hour
   */
  public static getExpirationTime({ token }: { token: string }): number {
    if (!token || typeof token !== 'string') {
      throw new ValidationError('Invalid token: must be a non-empty string.');
    }

    try {
      const decoded = jwt.decode(token) as { exp?: number };
      if (!decoded || !decoded.exp) {
        throw new BaseError(
          'Invalid token or missing expiration claim.',
          'JWT_ERROR',
        );
      }

      const currentTimestamp = Math.floor(Date.now() / 1000);
      const remainingTime = decoded.exp - currentTimestamp;

      return remainingTime > 0 ? remainingTime : 0;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      throw new BaseError(
        `Failed to get JWT token expiration time: ${errorMessage}`,
        'JWT_ERROR',
        undefined,
        undefined,
        { cause: error },
      );
    }
  }
}
