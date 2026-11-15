// ======================================
// DYNAMIC PROGRAMMING - HELD KARP
// ======================================

function dynamicProgramming(matrix) {

    const startTime = performance.now();

    const n = matrix.length;

    const dp = new Map();
    const parent = new Map();

    // Base cases
    for (let i = 1; i < n; i++) {

        const mask = 1 << (i - 1);
        const key = mask + "," + i;

        dp.set(key, matrix[0][i]);
    }

    // Calculate minimum costs
    for (let mask = 1; mask < (1 << (n - 1)); mask++) {

        for (let current = 1; current < n; current++) {

            const currentBit = 1 << (current - 1);

            if (!(mask & currentBit)) {
                continue;
            }

            const previousMask = mask ^ currentBit;

            if (previousMask === 0) {
                continue;
            }

            let bestCost = Infinity;
            let bestPrevious = -1;

            for (let previous = 1; previous < n; previous++) {

                const previousBit = 1 << (previous - 1);

                if (!(previousMask & previousBit)) {
                    continue;
                }

                const previousKey = previousMask + "," + previous;

                const previousCost = dp.get(previousKey);

                const newCost =
                    previousCost + matrix[previous][current];

                if (newCost < bestCost) {

                    bestCost = newCost;
                    bestPrevious = previous;
                }
            }

            const key = mask + "," + current;

            dp.set(key, bestCost);
            parent.set(key, bestPrevious);
        }
    }

    // Find final minimum route cost
    const fullMask = (1 << (n - 1)) - 1;

    let bestDistance = Infinity;
    let lastNode = -1;

    for (let i = 1; i < n; i++) {

        const key = fullMask + "," + i;

        const totalCost =
            dp.get(key) + matrix[i][0];

        if (totalCost < bestDistance) {

            bestDistance = totalCost;
            lastNode = i;
        }
    }

    // Reconstruct the route
    let route = [];

    let mask = fullMask;
    let current = lastNode;

    while (current !== -1) {

        route.push(current);

        const key = mask + "," + current;

        const previous = parent.has(key)
            ? parent.get(key)
            : -1;

        mask ^= 1 << (current - 1);

        current = previous;
    }

    route.reverse();

    route.unshift(0);
    route.push(0);

    const endTime = performance.now();

    return {

        route: route,
        distance: bestDistance,
        time: endTime - startTime,

        timeComplexity: "O(n² × 2ⁿ)",
        spaceComplexity: "O(n × 2ⁿ)"

    };
}