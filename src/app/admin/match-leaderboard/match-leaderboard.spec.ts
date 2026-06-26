import {
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';

import { MatchLeaderboard } from './match-leaderboard';

describe('MatchLeaderboard', () => {
  let component: MatchLeaderboard;
  let fixture: ComponentFixture<MatchLeaderboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchLeaderboard],
    }).compileComponents();

    fixture = TestBed.createComponent(MatchLeaderboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
