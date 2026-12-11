import { createRuntimeContext } from '../../../../../../../test/runtime-context.fixture';

import { ProfileEntity, type AuthServiceInterface, type ProfileServiceInterface } from '@library/domain';
import {
  HttpException,
  NetworkError,
  TransportTimeoutError,
  type ApplicationStoreInterface,
  type SessionRuntimeStateInterface,
} from '@sellgar/app';
import { describe, expect, it, vi } from 'vitest';

import { SignInController } from '../sign-in.controller.ts';

const createController = () => {
  const authService = {
    signIn: vi.fn(),
  } as unknown as AuthServiceInterface;
  const profileService = {
    get: vi.fn(),
  } as unknown as ProfileServiceInterface;
  const store = {
    set: vi.fn(),
  } as unknown as ApplicationStoreInterface;
  const session = {
    setAnonymous: vi.fn(),
    setAuthenticated: vi.fn(),
  } as unknown as SessionRuntimeStateInterface;

  return {
    authService,
    controller: new SignInController(authService, profileService, store, session),
    profileService,
    session,
    store,
  };
};

const createActionArgs = (): Parameters<SignInController['action']>[0] => ({
  ...createRuntimeContext(),
  payload: {
    login: 'admin@sellgar.ru',
    password: 'password',
  },
  signal: new AbortController().signal,
});

describe('SignInController', () => {
  it('выполняет полный сценарий входа и переводит session в authenticated', async () => {
    const fixture = createController();
    const profile = {} as ProfileEntity;

    vi.mocked(fixture.profileService.get).mockResolvedValue(profile);

    await expect(fixture.controller.action(createActionArgs())).resolves.toBeUndefined();

    expect(fixture.authService.signIn).toHaveBeenCalledWith('admin@sellgar.ru', 'password');
    expect(fixture.profileService.get).toHaveBeenCalledOnce();
    expect(fixture.store.set).toHaveBeenCalledWith(ProfileEntity, profile);
    expect(fixture.session.setAuthenticated).toHaveBeenCalledOnce();
    expect(fixture.session.setAnonymous).not.toHaveBeenCalled();
    expect(vi.mocked(fixture.authService.signIn).mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(fixture.profileService.get).mock.invocationCallOrder[0],
    );
    expect(vi.mocked(fixture.profileService.get).mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(fixture.store.set).mock.invocationCallOrder[0],
    );
    expect(vi.mocked(fixture.store.set).mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(fixture.session.setAuthenticated).mock.invocationCallOrder[0],
    );
  });

  it('не превращает неожиданную ошибку в обычный отказ входа', async () => {
    const fixture = createController();
    const error = new Error('Unauthorized');

    vi.mocked(fixture.authService.signIn).mockRejectedValue(error);

    await expect(fixture.controller.action(createActionArgs())).rejects.toBe(error);

    expect(fixture.profileService.get).not.toHaveBeenCalled();
    expect(fixture.store.set).not.toHaveBeenCalled();
    expect(fixture.session.setAuthenticated).not.toHaveBeenCalled();
    expect(fixture.session.setAnonymous).toHaveBeenCalledOnce();
  });

  it.each([
    [401, 'Неверный email или пароль'],
    [403, 'Нет доступа к админке'],
    [429, 'Слишком много попыток'],
    [408, 'Сервер не ответил вовремя'],
    [504, 'Сервер не ответил вовремя'],
    [500, 'Сервис входа временно недоступен'],
    [503, 'Сервис входа временно недоступен'],
    [400, 'Не удалось войти'],
  ])('возвращает HTTP %i как результат для ошибки формы', async (status, message) => {
    const fixture = createController();
    const technicalMessage = 'internal-secret-response';
    const error = new HttpException({ message: technicalMessage, stack: technicalMessage }, status);

    vi.mocked(fixture.authService.signIn).mockRejectedValue(error);

    const result = await fixture.controller.action(createActionArgs());

    expect(result?.error.type).toBe(String(status));
    expect(result?.error.message).toContain(message);
    expect(JSON.stringify(result)).not.toContain(technicalMessage);
    expect(fixture.profileService.get).not.toHaveBeenCalled();
    expect(fixture.store.set).not.toHaveBeenCalled();
    expect(fixture.session.setAuthenticated).not.toHaveBeenCalled();
    expect(fixture.session.setAnonymous).toHaveBeenCalledOnce();
  });

  it.each([
    [new NetworkError('internal-network-details'), 'network', 'Не удалось связаться с сервером'],
    [new TransportTimeoutError('internal-timeout-details'), 'timeout', 'Сервер не ответил вовремя'],
  ])('возвращает транспортный отказ для формы', async (error, type, message) => {
    const fixture = createController();

    vi.mocked(fixture.authService.signIn).mockRejectedValue(error);

    const result = await fixture.controller.action(createActionArgs());

    expect(result?.error.type).toBe(type);
    expect(result?.error.message).toContain(message);
    expect(JSON.stringify(result)).not.toContain('internal-');
    expect(fixture.session.setAuthenticated).not.toHaveBeenCalled();
  });

  it('разрешает повторный вход после отказа', async () => {
    const fixture = createController();
    const profile = {} as ProfileEntity;

    vi.mocked(fixture.authService.signIn)
      .mockRejectedValueOnce(new HttpException('Unauthorized', 401))
      .mockResolvedValueOnce(undefined);
    vi.mocked(fixture.profileService.get).mockResolvedValue(profile);

    expect(await fixture.controller.action(createActionArgs())).toHaveProperty('error');
    await expect(fixture.controller.action(createActionArgs())).resolves.toBeUndefined();

    expect(fixture.authService.signIn).toHaveBeenCalledTimes(2);
    expect(fixture.session.setAnonymous).toHaveBeenCalledOnce();
    expect(fixture.session.setAuthenticated).toHaveBeenCalledOnce();
    expect(fixture.store.set).toHaveBeenCalledWith(ProfileEntity, profile);
  });
});
