let offlineLocationQueue = [];
let isConnectedToInternet = false;

// Simulated ambulance driving through a valley
function updateAmbulanceLocation(ambulanceId, newCoords) {
  const logPayload = {
    ambulanceId,
    timestamp: Date.now(),
    ...newCoords,
  };

  if (isConnectedToInternet) {
    console.log("Telemetry sent to central server directly.");
    return { success: true, status: 'synced' };
  } else {
    console.log("No internet Connection! Syncing Paused.");

    try {
        const length = offlineLocationQueue.length;
    if (length == 0){
        offlineLocationQueue.push(logPayload)
        console.log("Queueing new offline coordinates")
        return {success: false, status: 'Unsynced'}
    }
    
    const lastCoords = offlineLocationQueue[length - 1];

    if (lastCoords.lat != newCoords.lat || lastCoords.lng != newCoords.lng){
       offlineLocationQueue.push(logPayload)
       console.log("Queueing new offline coordinates")
        
    }else{
         console.log("Duplicate coordinates ignored")
    }


    return {success: false, status: 'Unsynced'}
        
    } catch (error) {
        console.error(" Error has occured",error.message)
        return { success: false, status: 'Error', message: error.message };
        
    }
    // The throw was deleted
    
  }
}

// =========================================================================
// AUTOMATED RUNTIME VALIDATION (Do not modify this section)
// Tests your code against network safety and data duplication rules.
// =========================================================================
function runTestFramework() {
  console.log("Starting mobile sync validation tests...");

  try {
    // Send first coordinate while offline
    updateAmbulanceLocation("amb-04", { lat: -1.234, lng: 36.789 });

    // Send identical coordinate immediately after (simulating a stationary vehicle)
    updateAmbulanceLocation("amb-04", { lat: -1.234, lng: 36.789 });

    // Send a new unique coordinate
    updateAmbulanceLocation("amb-04", { lat: -1.235, lng: 36.790 });

    console.log("\n--- Validation Results ---");
    console.log(`Total records sitting in queue: ${offlineLocationQueue.length}`);

    if (offlineLocationQueue.length === 0) {
      console.log("FAIL: No data was captured or queued while offline.");
    } else if (offlineLocationQueue.length > 2) {
      console.log("FAIL: Redundant duplicate coordinates were added to the queue.");
    } else if (offlineLocationQueue.length === 2) {
      console.log("SUCCESS: Application handles offline states smoothly and optimizes storage bandwidth!");
    }
  } catch (globalCrash) {
    console.log("\nFAIL: The script crashed completely with error ->", globalCrash.message);
  }

  console.log("");
}

runTestFramework();
