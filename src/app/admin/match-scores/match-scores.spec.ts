import {
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';

import { MatchScores } from './match-scores';

describe('MatchScores', () => {
  let component: MatchScores;
  let fixture: ComponentFixture<MatchScores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchScores],
    }).compileComponents();

    fixture = TestBed.createComponent(MatchScores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
