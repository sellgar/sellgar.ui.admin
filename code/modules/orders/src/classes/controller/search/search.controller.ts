import { Controller, Inject, RouteQueryServiceInterface } from '@sellgar/app';

import { OrderSearchQuery } from './query/order-search.query.ts';
import { SearchControllerInterface } from './search-controller.interface.ts';

@Controller()
export class SearchController implements SearchControllerInterface {
  constructor(@Inject(RouteQueryServiceInterface) private readonly query: RouteQueryServiceInterface) {}
  loader() {
    return this.query.get(OrderSearchQuery);
  }
  action(args: Parameters<SearchControllerInterface['action']>[0]) {
    return this.query.set(OrderSearchQuery, args.payload);
  }
}
