function maxProfit(n) {
  const buildings = [
    { name: "T", buildTime: 5, earning: 1500 },
    { name: "P", buildTime: 4, earning: 1000 },
    { name: "C", buildTime: 10, earning: 2000 },
  ];

  const memo = new Map();

  function solve(timeLeft, idx) {
    if (timeLeft <= 0 || idx >= buildings.length) return { profit: 0, combo: [] };

    const key = `${timeLeft}-${idx}`;
    if (memo.has(key)) return memo.get(key);

    const b = buildings[idx];
    const exclude = solve(timeLeft, idx + 1);

    let include = { profit: 0, combo: [] };
    if (timeLeft > b.buildTime) {
      const earned = (timeLeft - b.buildTime) * b.earning;
      const sub = solve(timeLeft - b.buildTime, idx);
      include = {
        profit: earned + sub.profit,
        combo: [b.name, ...sub.combo],
      };
    }

    const best = include.profit >= exclude.profit ? include : exclude;
    memo.set(key, best);
    return best;
  }

  return solve(n, 0);
}