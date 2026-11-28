import { observable, action, makeObservable } from 'mobx';
import { uuid } from '@utils/generate';

import type { IPush } from './types';

export class PushController {
  @observable items: IPush[] = [];

  constructor() {
    makeObservable(this);
  }

  @action add(options: Omit<IPush, 'uuid'>) {
    const newPush: IPush = { uuid: uuid(), autoClose: true, timeoutClose: 4, ...options };
    this.items = [...this.items, newPush];
  }

  @action remove(uuid: string) {
    this.items = this.items.filter((push) => push.uuid !== uuid);
  }
}
