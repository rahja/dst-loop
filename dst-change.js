// Force the process to think it's in Los Angeles
//process.env.TZ = 'America/Los_Angeles';
//process.env.TZ = 'America/Denver';
//process.env.TZ = 'America/Chicago';
process.env.TZ = 'America/New_York';

function testDSTLoop() {
    const MS_PER_DAY = 24 * 60 * 60 * 1000;

    const toMidnight = (d) => {
        let res = new Date(d);
        res.setHours(0, 0, 0, 0);
        return res;
    };

    // 1. Set time to Nov 2, 2025, 01:00 AM (the SECOND 1 AM, i.e., PST)
    // In Pacific Time, Nov 2nd 2025 has 25 hours.
    let currentTime = new Date("2025-11-02T01:00:00"); 
    // let currentTime = new Date("2026-03-08T01:00:00"); 

    console.log("Current Local Time:", currentTime.toString()); 
    // Should show: Sun Nov 02 2025 01:00:00 GMT-0800 (Pacific Standard Time)

    // 2. Apply your app's logic
    let midnight = toMidnight(currentTime);
    let nextAlarm = new Date(midnight.getTime() + MS_PER_DAY);

    console.log("Midnight of Today:", midnight.toString());
    console.log("Calculated Next Alarm:", nextAlarm.toString());

    // THE PROOF
    if (nextAlarm.getDate() === 2 && nextAlarm.getHours() === 23) {
        console.error("!!! BUG REPRODUCED !!!");
        console.error("The alarm is set for 11:00 PM on the SAME DAY (Nov 2).");
    }

    // 3. Simulate the loop at 11:00 PM
    let loopTime = nextAlarm; 
    let loopMidnight = toMidnight(loopTime);
    let recomputedAlarm = new Date(loopMidnight.getTime() + MS_PER_DAY);

    console.log("\nRecomputing next alarm...");
    console.log("New Alarm Target:", recomputedAlarm.toString());

    if (recomputedAlarm.getTime() === loopTime.getTime()) {
        console.error("!!! INFINITE LOOP CONFIRMED !!!");
        console.error("The next alarm is identical to the current time.");
    }
}

testDSTLoop();