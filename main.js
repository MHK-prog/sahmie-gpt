(function (root, factory) {
  const analyzeQuotaPace = factory();
  if (typeof module === "object" && module.exports) module.exports = analyzeQuotaPace;
  if (root) root.analyzeQuotaPace = analyzeQuotaPace;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  /** Analyze quota usage across a fixed renewal period. Percent values use 0?100. */
  return function analyzeQuotaPace(remainingPct, remainingDays, totalDays = 7) {
    for (const [name, value] of [["remainingPct", remainingPct], ["remainingDays", remainingDays], ["totalDays", totalDays]]) {
      if (!Number.isFinite(value)) throw new TypeError(`${name} must be a finite number`);
    }
    if (remainingPct < 0 || remainingPct > 100) throw new RangeError("remainingPct must be between 0 and 100");
    if (!Number.isInteger(remainingDays) || remainingDays < 0) throw new RangeError("remainingDays must be a non-negative integer");
    if (!Number.isInteger(totalDays) || totalDays < 1) throw new RangeError("totalDays must be a positive integer");
    if (remainingDays > totalDays) throw new RangeError("remainingDays cannot exceed totalDays");

    const usedDays = totalDays - remainingDays;
    const usedPct = 100 - remainingPct;
    const dailyBurnRate = usedDays > 0 ? usedPct / usedDays : 0;
    const allowedDailyRate = remainingDays > 0 ? remainingPct / remainingDays : 0;
    const isOnTrack = remainingDays === 0 ? remainingPct >= 0 : dailyBurnRate <= allowedDailyRate;

    return {
      dailyBurnRate: Number(dailyBurnRate.toFixed(1)),
      allowedDailyRate: Number(allowedDailyRate.toFixed(1)),
      isOnTrack,
      usedDays,
      remainingDays
    };
  };
});
