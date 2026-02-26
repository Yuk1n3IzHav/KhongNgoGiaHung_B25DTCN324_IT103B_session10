
const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 2 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 3 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 }
    }
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 }
    }
  }
];

function generatePlayerSeasonReport(playerName, teamHistory) {

  const player = teamHistory.find(p => p.name === playerName);

  if (!player) {
    return "Không tìm thấy cầu thủ " + playerName;
  }

  let totalMatches = 0;
  let totalGoals = 0;
  let totalAssists = 0;
  let totalYellowCards = 0;

  let bestSeason = {
    season: "",
    goals: 0,
    assists: 0
  };

  for (const season in player.seasons) {
    const data = player.seasons[season];

    totalMatches += data.matches;
    totalGoals += data.goals;
    totalAssists += data.assists;
    totalYellowCards += data.yellowCards;

    if (
      data.goals > bestSeason.goals ||
      (data.goals === bestSeason.goals && data.assists > bestSeason.assists)
    ) {
      bestSeason = {
        season: season,
        goals: data.goals,
        assists: data.assists
      };
    }
  }

  const averageGoalsPerMatch = Number((totalGoals / totalMatches).toFixed(2));
  const averageAssistsPerMatch = Number((totalAssists / totalMatches).toFixed(2));

  const report = {
    name: player.name,
    position: player.position,
    nationality: player.nationality,
    careerStats: {
      totalMatches: totalMatches,
      totalGoals: totalGoals,
      totalAssists: totalAssists,
      totalYellowCards: totalYellowCards,
      averageGoalsPerMatch: averageGoalsPerMatch,
      averageAssistsPerMatch: averageAssistsPerMatch,
      bestSeason: bestSeason
    }
  };

  return report;
}

console.log(generatePlayerSeasonReport("Messi", teamHistory));