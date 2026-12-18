import { getRedisProviderConfig } from './redis-provider';

describe('Redis provider config', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env.REDIS_HOST = 'redis.test';
    process.env.REDIS_PORT = '6380';
    delete process.env.REDIS_PASSWORD;
    delete process.env.REDIS_USERNAME;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('passes REDIS_USERNAME and REDIS_PASSWORD for ACL authentication', () => {
    process.env.REDIS_USERNAME = 'novu';
    process.env.REDIS_PASSWORD = 'secret';

    const config = getRedisProviderConfig();

    expect(config.username).toEqual('novu');
    expect(config.password).toEqual('secret');
  });

  it('keeps password-only authentication when REDIS_USERNAME is unset', () => {
    process.env.REDIS_PASSWORD = 'secret';

    const config = getRedisProviderConfig();

    expect(config.password).toEqual('secret');
    expect(config).not.toHaveProperty('username');
  });

  it.each(['', 'undefined', 'null'])('ignores REDIS_USERNAME set to %j', (value) => {
    process.env.REDIS_USERNAME = value;

    expect(getRedisProviderConfig()).not.toHaveProperty('username');
  });
});
