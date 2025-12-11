import { TestBed } from '@angular/core/testing';

import { AuthModelsService } from './auth.models.service';

describe('AuthModelsService', () => {
  let service: AuthModelsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthModelsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
