// ======================================
// BRUTE FORCE ALGORITHM
// Travelling Salesperson Problem (TSP)
// ======================================

function bruteForce(matrix) {

    const startTime = performance.now();

    const n = matrix.length;

    let bestDistance = Infinity;

    let bestRoute = [];

    // Track visited customers
    let visited = Array(n).fill(false);

    // Start from restaurant (index 0)
    let currentRoute = [0];

    visited[0] = true;


    // Generate all possible delivery routes
    function calculateRoute(currentDistance) {

        // Check whether all locations are visited
        if (currentRoute.length === n) {

            // Return to the starting restaurant
            const totalDistance =
                currentDistance +
                matrix[currentRoute[n - 1]][0];


            // Update the shortest route
            if (totalDistance < bestDistance) {

                bestDistance = totalDistance;

                bestRoute = [...currentRoute, 0];

            }

            return;

        }


        // Try every unvisited customer
        for (let i = 1; i < n; i++) {

            if (!visited[i]) {

                // Mark customer as visited
                visited[i] = true;

                // Add customer to current route
                currentRoute.push(i);


                // Calculate distance and explore next customer
                calculateRoute(
                    currentDistance +
                    matrix[currentRoute[currentRoute.length - 2]][i]
                );


                // Backtrack
                currentRoute.pop();

                visited[i] = false;

            }

        }

    }


    // Start generating routes
    calculateRoute(0);


    const endTime = performance.now();


    // Return results
    return {

        route: bestRoute,

        distance: bestDistance,

        time: endTime - startTime,

        timeComplexity: "O(n!)",

        spaceComplexity: "O(n)"

    };

}