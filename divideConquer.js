// ======================================
// DIVIDE AND CONQUER HEURISTIC
// ======================================

function divideConquer(matrix) {

    const startTime = performance.now();


    // Find the route for a group of customers

    function solveGroup(nodes) {

        if (nodes.length <= 1) {
            return nodes;
        }


        // Divide into two groups

        const middle = Math.floor(nodes.length / 2);

        const left = nodes.slice(0, middle);

        const right = nodes.slice(middle);


        // Recursively solve both groups

        const leftRoute = solveGroup(left);

        const rightRoute = solveGroup(right);


        // Compare possible orientations

        const candidates = [

            leftRoute.concat(rightRoute),

            leftRoute.concat([...rightRoute].reverse()),

            [...leftRoute].reverse().concat(rightRoute),

            [...leftRoute].reverse().concat([...rightRoute].reverse())

        ];


        let bestRoute = candidates[0];

        let bestCost = Infinity;


        for (const candidate of candidates) {

            let cost = 0;

            for (let i = 0; i < candidate.length - 1; i++) {

                cost += matrix[candidate[i]][candidate[i + 1]];

            }

            if (cost < bestCost) {

                bestCost = cost;

                bestRoute = candidate;

            }

        }


        return bestRoute;

    }


    // Customer nodes start from index 1

    const customers = [];

    for (let i = 1; i < matrix.length; i++) {

        customers.push(i);

    }


    const customerRoute = solveGroup(customers);


    const route = [0, ...customerRoute, 0];


    // Calculate total distance

    let totalDistance = 0;

    for (let i = 0; i < route.length - 1; i++) {

        totalDistance += matrix[route[i]][route[i + 1]];

    }


    const endTime = performance.now();


    return {

        route: route,

        distance: totalDistance,

        time: endTime - startTime

    };

}