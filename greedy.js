// ======================================
// GREEDY ALGORITHM
// Nearest Neighbour Approach
// Travelling Salesperson Problem (TSP)
// With Intermediate Calculations
// ======================================

function greedy(matrix) {

    const startTime = performance.now();

    const n = matrix.length;

    let visited = Array(n).fill(false);

    let route = [0];

    let totalDistance = 0;

    let current = 0;

    let steps = [];

    visited[0] = true;

    // Visit all customers
    for (let count = 1; count < n; count++) {

        let nearest = -1;

        let minimumDistance = Infinity;

        // Find nearest unvisited customer
        for (let i = 1; i < n; i++) {

            if (
                !visited[i] &&
                matrix[current][i] < minimumDistance
            ) {

                minimumDistance = matrix[current][i];

                nearest = i;
            }
        }

        // Store distance before moving
        const from = current;

        const travelDistance = matrix[from][nearest];

        // Move to nearest customer
        route.push(nearest);

        visited[nearest] = true;

        totalDistance += travelDistance;

        current = nearest;

        // Store intermediate result
        steps.push({

            route: [...route],

            distance: totalDistance,

            calculation:
                `${travelDistance} ( ${from} → ${nearest} ) | Cumulative: ${totalDistance}`,

            status: "Customer Selected"

        });
    }

    // Return to restaurant
    const returnDistance = matrix[current][0];

    totalDistance += returnDistance;

    route.push(0);

    // Store final route
    steps.push({

        route: [...route],

        distance: totalDistance,

        calculation:
            `${returnDistance} ( ${current} → 0 ) | Total: ${totalDistance}`,

        status: "Route Completed"

    });

    const endTime = performance.now();

    return {

        route: route,

        distance: totalDistance,

        time: endTime - startTime,

        timeComplexity: "O(n²)",

        spaceComplexity: "O(n)",

        steps: steps

    };
}