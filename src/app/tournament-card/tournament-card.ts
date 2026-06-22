import {
  Component,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';

@Component({
  selector: 'app-tournament-card',
  standalone: true,
  imports: [],
  templateUrl: './tournament-card.html',
  styleUrl: './tournament-card.css',
})
export class TournamentCard {
  @Input()
  tournamentId = 0;

  @Input()
  name = '';

  @Input()
  status = '';

  @Input()
  startDate = '';

  @Input()
  endDate = '';

  @Output()
  matchClicked = new EventEmitter<number>();

  viewMatches() {
    this.matchClicked.emit(this.tournamentId);
  }
}
