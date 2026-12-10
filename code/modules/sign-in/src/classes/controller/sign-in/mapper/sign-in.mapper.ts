import { isHttpException, NetworkError, TransportTimeoutError } from '@sellgar/app';

import type { SignInInput } from '../input/sign-in.input.ts';
import type { SignInResult } from '../result/sign-in.result.ts';

export class SignInMapper {
  static toAuthCredentials(input: SignInInput) {
    return {
      email: input.login,
      password: input.password,
    };
  }

  static toErrorResult(error: unknown): SignInResult | undefined {
    if (error instanceof NetworkError) {
      return {
        error: {
          type: 'network',
          message: 'Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз.',
        },
      };
    }

    if (error instanceof TransportTimeoutError) {
      return { error: { type: 'timeout', message: 'Сервер не ответил вовремя. Попробуйте войти ещё раз.' } };
    }

    if (!isHttpException(error)) return undefined;

    let message = 'Не удалось войти. Попробуйте ещё раз. Если ошибка повторится, обратитесь к администратору.';

    switch (error.status) {
      case 401:
        message = 'Неверный email или пароль. Проверьте данные и попробуйте ещё раз.';
        break;
      case 403:
        message = 'Нет доступа к админке. Обратитесь к администратору.';
        break;
      case 429:
        message = 'Слишком много попыток входа. Подождите немного и попробуйте снова.';
        break;
      case 408:
      case 504:
        message = 'Сервер не ответил вовремя. Попробуйте войти ещё раз.';
        break;
      default:
        if (error.status >= 500) message = 'Сервис входа временно недоступен. Попробуйте позже.';
    }

    return { error: { type: String(error.status), message } };
  }
}
