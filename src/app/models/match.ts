export interface Match {

  id: number;

  match_date: string;

  status: string;

  team1: {
    id: number;
    team_name: string;
  };

  team2: {
    id: number;
    team_name: string;
  };

}