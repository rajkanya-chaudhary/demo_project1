import { TestBed } from '@angular/core/testing';

import { User1 } from './user1';

describe('User', () => {
  let service: User1;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(User1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
