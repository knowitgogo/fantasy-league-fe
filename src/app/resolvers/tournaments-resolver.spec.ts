import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { tournamentsResolver } from './tournaments-resolver';

describe('tournamentsResolver', () => {
  const executeResolver: ResolveFn<boolean> = (
    ...resolverParameters
  ) =>
    TestBed.runInInjectionContext(() =>
      tournamentsResolver(...resolverParameters),
    );

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
