import type { ControllerArgs, WithPayload } from '@sellgar/app';

import type { SignInInput } from './input/sign-in.input.ts';
import type { SignInResult } from './result/sign-in.result.ts';

export abstract class SignInControllerInterface {
  abstract action(args: ControllerArgs<WithPayload<SignInInput>>): Promise<SignInResult | void>;
}
