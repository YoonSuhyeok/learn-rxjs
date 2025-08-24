import { Observable } from 'rxjs';
import { test, expect } from '@jest/globals';

const observable = new Observable<number>((subscriber) => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.next(3);
  setTimeout(() => {
    subscriber.next(4);
    subscriber.complete();
  }, 1000);
});

test('Observable emits values correctly', (done) => {
  const values: number[] = [];
  observable.subscribe({
    next(value) {
      values.push(value);
    },
    complete() {
      expect(values).toEqual([1, 2, 3, 4]);
      done();
    },
  });
});