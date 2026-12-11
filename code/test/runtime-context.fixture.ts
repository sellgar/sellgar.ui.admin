import type { RuntimeContextInterface, ApplicationStoreClassKey } from '@sellgar/app';

/** Common framework capabilities for tests that invoke lifecycle participants directly. */
export const createRuntimeContext = (): RuntimeContextInterface => {
  const entries = new Map<ApplicationStoreClassKey<unknown>, unknown>();
  return {
    app: {
      lifecycle: { exception: null, phase: 'ready' },
      location: null,
      subscribe: () => () => undefined,
      subscribeLocation: () => () => undefined,
    },
    session: {
      phase: 'unknown',
      revision: 0,
      expire() {},
      setAnonymous() {},
      setAuthenticated() {},
      setUnknown() {},
      subscribe: () => () => undefined,
      subscribeInterruption: () => () => undefined,
    },
    store: {
      clear: () => entries.clear(),
      delete: (key) => {
        entries.delete(key);
      },
      get: <TValue>(key: ApplicationStoreClassKey<TValue>) => entries.get(key) as TValue | undefined,
      getMany: <TValue>(key: ApplicationStoreClassKey<TValue>) => entries.get(key) as TValue[] | undefined,
      has: (key) => entries.has(key),
      set: (key, value) => {
        entries.set(key, value);
      },
      setMany: (key, values) => {
        entries.set(key, [...values]);
      },
    },
    disposables: { add() {} },
    signal: new AbortController().signal,
  };
};
