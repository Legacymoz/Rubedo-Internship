// =========================================================================
// MOCK POSTGRESQL ENVIRONMENT (Do not modify this section)
// Simulates a real PostgreSQL database client behavior for local testing
// =========================================================================
const mockDbClient = {
	query: async (queryString, params) => {
		if (!queryString || queryString.trim() === "") {
			throw new Error("FAIL: Your query text string is empty.");
		}
		if (!params || params.length !== 2) {
			throw new Error(
				"FAIL: You must provide exactly 2 parameters in your values array."
			);
		}
		if (
			queryString.includes("${params}") ||
			queryString.includes("${params}") ||
			queryString.includes("`")
		) {
			throw new Error(
				"SECURITY RISK: Do not hardcode strings using interpolation. Use $1 and $2 placeholder parameters."
			);
		}

		console.log("\n--- Mock DB Execution ---");
		console.log("SQL Executed:", queryString.trim().replace(/\s+/g, " "));
		console.log("Parameters Bound Successfully:", params);

		return { rowCount: 1 };
	},
};

// =========================================================================
// INTERN TASK: Complete the function below
// =========================================================================
async function saveDispatchLogToDb(dbClient, patientId, ambulanceId) {
	// 1. Write your SQL INSERT statement targeting the 'dispatch_logs' table.
	// 2. Safely bind parameters using positional references ($1, $2) to avoid SQL injection.
	const queryText =
    `INSERT INTO dispatch_logs (patient_id, ambulance_id, timestamp) VALUES ($1, $2, NOW());`;
    const values = [patientId, ambulanceId];
	try {
		const result = await dbClient.query(queryText, values);
		if (result && result.rowCount === 1) {
			console.log("SUCCESS: Dispatch log created safely.\n");
			return true;
		}
	} catch (error) {
		console.error("CRITICAL EXCEPTION:", error.message, "\n");
		return false;
	}
}

// =========================================================================
// TEST EXECUTION RUNNER
// =========================================================================
async function runLocalTest() {
	console.log("Starting local test execution...");

	const testPatientId = "p-88392";
	const testAmbulanceId = "amb-04";

	await saveDispatchLogToDb(mockDbClient, testPatientId, testAmbulanceId);
}

runLocalTest();

