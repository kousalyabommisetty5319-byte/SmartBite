// ======================================
// GREEDY ALGORITHM
// Nearest Neighbour Approach
// Travelling Salesperson Problem (TSP)
// ======================================

function greedy(matrix) {

    const startTime = performance.now();

    const n = matrix.length;

    // Track visited locations
    let visited = Array(n).fill(false);

    // Start from restaurant
    let route = [0];

    let totalDistance = 0;

    let current = 0;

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


        // Move to nearest customer
        route.push(nearest);

        visited[nearest] = true;

        totalDistance += matrix[current][nearest];

        current = nearest;

    }


    // Return to restaurant
    totalDistance += matrix[current][0];

    route.push(0);


    const endTime = performance.now();


    // Return results
    return {

        route: route,

        distance: totalDistance,

        time: endTime - startTime,

        timeComplexity: "O(n²)",

        spaceComplexity: "O(n)"

    };

}