import { Snowflake } from '@sapphire/snowflake';
import { BaseError, ValidationError } from '../errors';

// Example Discord message id: 1322717493961297921

/**
 * Components of a Snowflake ID.
 */
export interface SnowflakeComponents {
  timestamp: bigint;
  workerId: bigint;
  processId: bigint;
  increment: bigint;
  epoch: bigint;
}

/**
 * Supported formats for Snowflake ID conversion.
 */
export type SnowflakeFormat = 'bigint' | 'string' | 'number';

/**
 * Utility class for working with Snowflake IDs using the @sapphire/snowflake library.
 */
export class SnowflakeUtils {
  private static readonly DEFAULT_EPOCH = new Date('2025-01-01T00:00:00.000Z');

  /**
   * Persistent Snowflake instances keyed by `epoch.getTime()`.
   *
   * The underlying `@sapphire/snowflake` `Snowflake` instance keeps an internal
   * increment counter that advances when multiple IDs are generated within the
   * same millisecond. Reusing the same instance per epoch is what guarantees
   * that two `generate`/`fromTimestamp` calls in the same millisecond produce
   * distinct IDs instead of colliding.
   */
  private static readonly instances = new Map<number, Snowflake>();

  /**
   * Returns the persistent Snowflake instance for the given epoch, creating it
   * on first use. Reusing the instance preserves the increment counter so that
   * same-millisecond generations do not collide.
   * @param {Date} epoch - The (already validated) epoch.
   * @returns {Snowflake} The cached Snowflake instance for the epoch.
   */
  private static getInstance(epoch: Date): Snowflake {
    const key = epoch.getTime();
    let instance = SnowflakeUtils.instances.get(key);
    if (!instance) {
      instance = new Snowflake(key);
      SnowflakeUtils.instances.set(key, instance);
    }
    return instance;
  }

  /**
   * Generates a Snowflake ID using a custom epoch.
   *
   * Snowflake IDs are epoch-relative: the SAME `epoch` must be supplied to
   * `decode`/`getTimestamp` to recover the correct timestamp.
   * @param {object} [params] - The parameters for the method.
   * @param {Date} [params.epoch=DEFAULT_EPOCH] - The custom epoch to use for generating the Snowflake.
   * @param {bigint} [params.workerId=0n] - The worker ID.
   * @param {bigint} [params.processId=0n] - The process ID.
   * @returns {bigint} The generated Snowflake ID.
   * @throws {ValidationError} Throws a ValidationError if the epoch is invalid.
   * @example
   * // Generate a Snowflake ID with default parameters
   * const id = SnowflakeUtils.generate();
   *
   * // Generate a Snowflake ID with custom parameters
   * const customId = SnowflakeUtils.generate({
   *   epoch: new Date('2023-01-01T00:00:00.000Z'),
   *   workerId: 1n,
   *   processId: 2n
   * });
   */
  public static generate({
    epoch = SnowflakeUtils.DEFAULT_EPOCH,
    workerId = 0n,
    processId = 0n,
  }: {
    epoch?: Date;
    workerId?: bigint;
    processId?: bigint;
  } = {}): bigint {
    if (!(epoch instanceof Date) || isNaN(epoch.getTime())) {
      throw new ValidationError('Invalid epoch: must be a valid Date object.');
    }

    const snowflake = SnowflakeUtils.getInstance(epoch);
    return snowflake.generate({ workerId, processId });
  }

  /**
   * Deconstructs a Snowflake ID into its components using a custom epoch.
   * @param {object} params - The parameters for the method.
   * @param {bigint | string} params.snowflakeId - The Snowflake ID to deconstruct.
   * @param {Date} [params.epoch=DEFAULT_EPOCH] - The custom epoch to use for deconstruction.
   * @returns {SnowflakeComponents} The components of the Snowflake ID.
   * @throws {ValidationError} Throws a ValidationError if the Snowflake ID or epoch is invalid.
   * @remarks
   * You MUST pass the same `epoch` that was used when the Snowflake was
   * generated. Decoding with a different epoch yields an incorrect timestamp.
   * @example
   * // Decode a Snowflake ID
   * const components = SnowflakeUtils.decode({
   *   snowflakeId: "1322717493961297921"
   * });
   * console.log(components); // { timestamp: 1234567890n, workerId: 1n, processId: 0n, increment: 42n, epoch: 1735689600000n }
   */
  public static decode({
    snowflakeId,
    epoch = SnowflakeUtils.DEFAULT_EPOCH,
  }: {
    snowflakeId: bigint | string;
    epoch?: Date;
  }): SnowflakeComponents {
    if (!snowflakeId || !/^\d+$/.test(snowflakeId.toString())) {
      throw new ValidationError(
        'Invalid Snowflake ID: must be a valid bigint or string.',
      );
    }

    if (!(epoch instanceof Date) || isNaN(epoch.getTime())) {
      throw new ValidationError('Invalid epoch: must be a valid Date object.');
    }

    const snowflake = SnowflakeUtils.getInstance(epoch);
    return snowflake.deconstruct(BigInt(snowflakeId));
  }

  /**
   * Gets the timestamp from a Snowflake ID using a custom epoch.
   * @param {object} params - The parameters for the method.
   * @param {bigint | string} params.snowflakeId - The Snowflake ID.
   * @param {Date} [params.epoch=DEFAULT_EPOCH] - The custom epoch to use.
   * @returns {Date} The extracted timestamp as a Date object.
   * @throws {ValidationError} Throws a ValidationError if the Snowflake ID or epoch is invalid.
   * @remarks
   * You MUST pass the same `epoch` that was used when the Snowflake was
   * generated, otherwise the recovered timestamp will be wrong.
   * @example
   * // Get the timestamp from a Snowflake ID
   * const timestamp = SnowflakeUtils.getTimestamp({
   *   snowflakeId: "1322717493961297921"
   * });
   * console.log(timestamp); // Date object representing when the Snowflake was created
   */
  public static getTimestamp({
    snowflakeId,
    epoch = SnowflakeUtils.DEFAULT_EPOCH,
  }: {
    snowflakeId: bigint | string;
    epoch?: Date;
  }): Date {
    const { timestamp } = SnowflakeUtils.decode({
      snowflakeId,
      epoch,
    });
    return new Date(Number(timestamp));
  }

  /**
   * Validates if a string is a valid Snowflake ID.
   * @param {object} params - The parameters for the method.
   * @param {string} params.snowflakeId - The string to validate as a Snowflake ID.
   * @returns {boolean} True if the string is a valid Snowflake ID, false otherwise.
   * @example
   * // Check if a string is a valid Snowflake ID
   * const isValid = SnowflakeUtils.isValidSnowflake({
   *   snowflakeId: "1322717493961297921"
   * });
   * console.log(isValid); // true
   */
  public static isValidSnowflake({
    snowflakeId,
  }: {
    snowflakeId: bigint | string;
  }): boolean {
    // A bigint produced by `generate` is always a valid, non-negative id.
    if (typeof snowflakeId === 'bigint') {
      return snowflakeId >= 0n;
    }

    if (!snowflakeId || typeof snowflakeId !== 'string') {
      return false;
    }

    // Snowflake IDs are non-negative numeric strings
    const numericRegex = /^\d+$/;
    if (!numericRegex.test(snowflakeId)) {
      return false;
    }

    try {
      // Check if it can be converted to BigInt without errors
      BigInt(snowflakeId);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Compares two Snowflake IDs to determine which one is newer.
   * @param {object} params - The parameters for the method.
   * @param {bigint | string} params.first - The first Snowflake ID.
   * @param {bigint | string} params.second - The second Snowflake ID.
   * @returns {number} 1 if first is newer, -1 if second is newer, 0 if they are the same.
   * @throws {ValidationError} Throws a ValidationError if either Snowflake ID is invalid.
   * @example
   * // Compare two Snowflake IDs
   * const result = SnowflakeUtils.compare({
   *   first: "1322717493961297921",
   *   second: "1322717493961297920"
   * });
   * console.log(result); // 1 (first is newer)
   */
  public static compare({
    first,
    second,
  }: {
    first: bigint | string;
    second: bigint | string;
  }): number {
    const firstBigInt = typeof first === 'string' ? BigInt(first) : first;
    const secondBigInt = typeof second === 'string' ? BigInt(second) : second;

    if (firstBigInt > secondBigInt) return 1;
    if (firstBigInt < secondBigInt) return -1;
    return 0;
  }

  /**
   * Creates a Snowflake ID from a timestamp.
   * @param {object} params - The parameters for the method.
   * @param {Date} params.timestamp - The timestamp to create the Snowflake from.
   * @param {Date} [params.epoch=DEFAULT_EPOCH] - The custom epoch to use.
   * @returns {bigint} A Snowflake ID with the specified timestamp.
   * @throws {ValidationError} Throws a ValidationError if the timestamp or epoch is invalid.
   * @example
   * // Create a Snowflake ID from a timestamp
   * const id = SnowflakeUtils.fromTimestamp({
   *   timestamp: new Date('2023-06-15T12:30:45.000Z')
   * });
   * console.log(id.toString());
   */
  public static fromTimestamp({
    timestamp,
    epoch = SnowflakeUtils.DEFAULT_EPOCH,
  }: {
    timestamp: Date;
    epoch?: Date;
  }): bigint {
    if (!(timestamp instanceof Date) || isNaN(timestamp.getTime())) {
      throw new ValidationError(
        'Invalid timestamp: must be a valid Date object.',
      );
    }

    if (!(epoch instanceof Date) || isNaN(epoch.getTime())) {
      throw new ValidationError('Invalid epoch: must be a valid Date object.');
    }

    const snowflake = SnowflakeUtils.getInstance(epoch);
    return snowflake.generate({ timestamp: timestamp.getTime() });
  }

  /**
   * Converts a Snowflake ID to a different format.
   * @param {object} params - The parameters for the method.
   * @param {bigint | string | number} params.snowflakeId - The Snowflake ID to convert.
   * @param {SnowflakeFormat} params.toFormat - The format to convert to ('bigint', 'string', or 'number').
   * @returns {bigint | string | number} The converted Snowflake ID.
   * @throws {ValidationError} Throws a ValidationError if the Snowflake ID is invalid or if the format is unsupported.
   * @remarks
   * WARNING: the `'number'` format is unusable for real-world Snowflake IDs.
   * A typical Snowflake exceeds `Number.MAX_SAFE_INTEGER`, so converting it to a
   * JavaScript `number` loses precision; this method throws rather than return a
   * corrupted value. `'number'` is retained only for small/synthetic IDs. Prefer
   * `'bigint'` or `'string'` for genuine Snowflakes.
   * @example
   * // Convert a Snowflake ID to string format
   * const stringId = SnowflakeUtils.convert({
   *   snowflakeId: 1322717493961297921n,
   *   toFormat: 'string'
   * });
   * console.log(stringId); // "1322717493961297921"
   *
   * // Convert a Snowflake ID to bigint format
   * const bigintId = SnowflakeUtils.convert({
   *   snowflakeId: "1322717493961297921",
   *   toFormat: 'bigint'
   * });
   * console.log(bigintId); // 1322717493961297921n
   */
  public static convert({
    snowflakeId,
    toFormat,
  }: {
    snowflakeId: bigint | string | number;
    toFormat: SnowflakeFormat;
  }): bigint | string | number {
    if (snowflakeId === undefined || snowflakeId === null) {
      throw new ValidationError(
        'Invalid Snowflake ID: must not be null or undefined.',
      );
    }

    try {
      // First, check if the ID is valid
      if (typeof snowflakeId === 'string' && !/^\d+$/.test(snowflakeId)) {
        throw new ValidationError(
          'Invalid Snowflake ID: must contain only digits.',
        );
      }

      // Convert to BigInt for validation
      let bigintValue: bigint;
      try {
        bigintValue =
          typeof snowflakeId === 'bigint' ? snowflakeId : BigInt(snowflakeId);
      } catch (e) {
        throw new ValidationError(
          'Invalid Snowflake ID: cannot be converted to BigInt.',
          undefined,
          undefined,
          undefined,
          undefined,
          { cause: e },
        );
      }

      // Convert to the desired format
      switch (toFormat) {
        case 'bigint':
          return bigintValue;
        case 'string':
          return bigintValue.toString();
        case 'number':
          // Check if the value is safe to be represented as number
          if (
            bigintValue > BigInt(Number.MAX_SAFE_INTEGER) ||
            bigintValue < BigInt(Number.MIN_SAFE_INTEGER)
          ) {
            throw new ValidationError(
              'Snowflake ID is too large to be safely converted to number.',
            );
          }
          return Number(bigintValue);
        default:
          throw new ValidationError(
            `Unsupported format: ${toFormat}. Supported formats are 'bigint', 'string', and 'number'.`,
          );
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new BaseError(
        'Invalid Snowflake ID',
        'SNOWFLAKE_ERROR',
        undefined,
        undefined,
        { cause: error },
      );
    }
  }
}
