const buildings = [
    { key: 'T', cost: 5,  earn: 1500 },
    { key: 'P', cost: 4,  earn: 1000 },
    { key: 'C', cost: 10, earn: 2000 },
  ];
   
  function calcEarnings(t, p, c, n) {
    const seq = [
      ...Array(t).fill(buildings[0]),
      ...Array(p).fill(buildings[1]),
      ...Array(c).fill(buildings[2]),
    ].sort((a, b) => b.earn - a.earn);
   
    let time = 0, total = 0;
    for (const b of seq) {
      time += b.cost;
      if (time >= n) return -1;
      total += b.earn * (n - time);
    }
    return total;
  }
   
  function solve(n) {
    let maxEarn = 0;
    const solutions = [];
   
    for (let c = 0; c * 10 < n; c++)
      for (let t = 0; t * 5 + c * 10 < n; t++)
        for (let p = 0; p * 4 + t * 5 + c * 10 < n; p++) {
          const earn = calcEarnings(t, p, c, n);
          if (earn > maxEarn) { maxEarn = earn; solutions.length = 0; }
          if (earn === maxEarn) solutions.push({ t, p, c });
        }
   
    console.log(`Time Units : ${n}`);
    console.log(`Earnings   : $${maxEarn.toLocaleString()}`);
    console.log(`Solutions  :`);
    solutions.forEach(({ t, p, c }, i) =>
      console.log(`  ${i + 1}. T:${t} P:${p} C:${c}`)
    );
    console.log();
  }
   
