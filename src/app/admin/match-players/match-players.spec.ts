import {
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';

import { MatchPlayers } from './match-players';

describe('MatchPlayers', () => {
  let component: MatchPlayers;
  let fixture: ComponentFixture<MatchPlayers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchPlayers],
    }).compileComponents();

    fixture = TestBed.createComponent(MatchPlayers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
