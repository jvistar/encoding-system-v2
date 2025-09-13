import { TestBed } from '@angular/core/testing';

import { VoterBrgyIdService } from './voter-brgy-id.service';

describe('VoterBrgyIdService', () => {
  let service: VoterBrgyIdService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VoterBrgyIdService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
