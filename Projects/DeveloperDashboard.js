
// ============================================
// DEVELOPER DASHBOARD
// JavaScript Promises and Async/Await Practice
// ============================================

// 1. Simulate fetching developer profile
function getProfile() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                name: "Saad",
                role: "Full Stack Developer",
                location: "Catania, Italy"
            });
        }, 1000);
    });
}

// 2. Simulate fetching developer projects
function getProjects() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Projects API failed"));
        }, 1500);
    });
}

// 3. Simulate fetching notifications
function getNotifications() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                "New message received",
                "Project completed"
            ]);
        }, 800);
    });
}

// ============================================
// 4. Load dashboard using Promise.allSettled()
// ============================================

async function loadDashboard() {
    console.log("Loading dashboard...\n");

    const results = await Promise.allSettled([
        getProfile(),
        getProjects(),
        getNotifications()
    ]);

    // Destructure results by their original positions
    const [profile, projects, notifications] = results;

    console.log("========== DASHBOARD ==========");

    // Display profile
    if (profile.status === "fulfilled") {
        console.log("Profile:", profile.value);
    } else {
        console.log("Profile Error:", profile.reason.message);
    }

    // Display projects
    if (projects.status === "fulfilled") {
        console.log("Projects:", projects.value);
    } else {
        console.log("Projects Error:", projects.reason.message);
    }

    // Display notifications
    if (notifications.status === "fulfilled") {
        console.log("Notifications:", notifications.value);
    } else {
        console.log("Notifications Error:", notifications.reason.message);
    }

    console.log("\nDashboard loading finished!");
}

// ============================================
// 5. Execute dashboard
// ============================================

loadDashboard();
