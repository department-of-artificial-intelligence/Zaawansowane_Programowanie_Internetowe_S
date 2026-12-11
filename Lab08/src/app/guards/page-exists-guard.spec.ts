import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { pageExistsGuard } from './page-exists-guard';

describe('pageExistsGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => pageExistsGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
