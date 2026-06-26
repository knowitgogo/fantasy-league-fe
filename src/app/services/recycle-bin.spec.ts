import { TestBed } from '@angular/core/testing';

import { RecycleBin } from './recycle-bin';

describe('RecycleBin', () => {
  let service: RecycleBin;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecycleBin);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
