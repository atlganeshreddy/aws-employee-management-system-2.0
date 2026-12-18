
/* =====================================================
   AWS EMPLOYEE MANAGEMENT SYSTEM
   Employee + Manager + Admin
   Cognito Login + Employee Registration
===================================================== */

/* 1. AWS CONFIGURATION */

const COGNITO_DOMAIN =
    "https://ap-south-1dhicbdon6.auth.ap-south-1.amazoncognito.com";

const CLIENT_ID = "7392h3crb7glo03drl2t8495pp";

const REDIRECT_URI =
    "https://d1sbl4nzrgq1dd.cloudfront.net";

const API_URL =
    "https://2x6sx9gns1.execute-api.ap-south-1.amazonaws.com";


/* 2. APPLICATION STYLING */

function addApplicationStyles() {
    if (document.getElementById("appCustomStyles")) return;

    const style = document.createElement("style");
    style.id = "appCustomStyles";

    style.textContent = `
        body {
            background: linear-gradient(135deg,#e0f2fe,#eef2ff,#f8fafc);
            background-attachment: fixed;
            min-height: 100vh;
        }

        #dashboardSection,
        #managerSection,
        #adminSection {
            background: rgba(255,255,255,.94);
            border: 1px solid rgba(255,255,255,.7);
            border-radius: 16px;
            box-shadow: 0 12px 35px rgba(15,23,42,.08);
            margin: 20px auto;
            padding: 25px;
            max-width: 1200px;
        }

        #dashboardContent,
        #managerContent,
        #adminContent {
            color: #1e293b;
            line-height: 1.6;
        }

        #appCustomStyles button {
            cursor: pointer;
            border: none;
            border-radius: 8px;
            padding: 11px 17px;
            background: #2563eb;
            color: white;
            font-weight: 600;
            margin: 4px;
            transition: background .2s,transform .2s;
        }

        #appCustomStyles button:hover {
            background: #1d4ed8;
            transform: translateY(-1px);
        }

        #adminSection input,
        #adminSection select,
        #adminSection textarea,
        #dashboardContent input,
        #dashboardContent select,
        #dashboardContent textarea {
            box-sizing: border-box;
            max-width: 100%;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            padding: 11px;
            margin-top: 7px;
            margin-bottom: 15px;
        }

        #adminSection table,
        #managerSection table,
        #dashboardSection table {
            width: 100%;
            border-collapse: collapse;
        }

        #adminSection th,#adminSection td,
        #managerSection th,#managerSection td,
        #dashboardSection th,#dashboardSection td {
            border-bottom: 1px solid #e2e8f0;
            padding: 13px;
            text-align: left;
        }

        #adminSection th,
        #managerSection th,
        #dashboardSection th {
            background: #eff6ff;
            color: #1e3a8a;
        }

        .app-card {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 20px;
            box-shadow: 0 4px 12px rgba(15,23,42,.04);
        }

        .app-status {
            display: inline-block;
            padding: 5px 11px;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 700;
        }

        .app-status-active,
        .app-status-approved {
            background: #dcfce7;
            color: #166534;
        }

        .app-status-inactive,
        .app-status-rejected {
            background: #fee2e2;
            color: #991b1b;
        }

        .app-status-pending {
            background: #fef3c7;
            color: #92400e;
        }

        .app-danger-button {
            background: #dc2626 !important;
        }

        .app-secondary-button {
            background: #475569 !important;
        }

        .app-register-button {
            background: #16a34a !important;
        }

        @media(max-width:600px) {
            #dashboardSection,
            #managerSection,
            #adminSection {
                margin: 10px;
                padding: 15px;
            }

            #adminSection th,#adminSection td,
            #managerSection th,#managerSection td,
            #dashboardSection th,#dashboardSection td {
                padding: 9px;
                font-size: 13px;
            }
        }
    `;

    document.head.appendChild(style);
}


/* 3. PKCE HELPERS */

function base64URL(buffer) {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
}

async function generateCodeChallenge(verifier) {
    const data = new TextEncoder().encode(verifier);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return base64URL(digest);
}


/* 4. LOGIN */

async function login() {
    try {
        const verifier = base64URL(
            crypto.getRandomValues(new Uint8Array(32))
        );

        sessionStorage.setItem("pkce_verifier", verifier);

        const challenge = await generateCodeChallenge(verifier);

        const loginURL =
            `${COGNITO_DOMAIN}/oauth2/authorize` +
            `?response_type=code` +
            `&client_id=${encodeURIComponent(CLIENT_ID)}` +
            `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
            `&scope=${encodeURIComponent("openid email")}` +
            `&code_challenge_method=S256` +
            `&code_challenge=${encodeURIComponent(challenge)}`;

        window.location.href = loginURL;

    } catch (error) {
        console.error(error);
        alert("Unable to start login. Please try again.");
    }
}


/* 5. EMPLOYEE REGISTRATION */

function register() {
    const signupURL =
        `${COGNITO_DOMAIN}/signup` +
        `?client_id=${encodeURIComponent(CLIENT_ID)}` +
        `&response_type=code` +
        `&scope=${encodeURIComponent("openid email")}` +
        `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}`;

    window.location.href = signupURL;
}


/* 6. ADD REGISTER BUTTON */

function addRegisterButton() {
    const loginSection = document.getElementById("loginSection");

    if (!loginSection) {
        console.warn("Login section not found.");
        return;
    }

    if (document.getElementById("employeeRegisterButton")) return;

    const text = document.createElement("p");
    text.textContent = "New employee? Create your account here.";
    text.style.cssText =
        "margin-top:15px;color:#475569;font-size:14px;";

    const button = document.createElement("button");
    button.id = "employeeRegisterButton";
    button.type = "button";
    button.textContent = "Register as Employee";
    button.className = "app-register-button";
    button.addEventListener("click", register);

    loginSection.appendChild(text);
    loginSection.appendChild(button);
}


/* 7. COGNITO CALLBACK */

async function handleCognitoCallback() {
    const params = new URLSearchParams(window.location.search);

    const code = params.get("code");
    const error = params.get("error");

    if (error) {
        alert(
            "Login failed: " +
            (params.get("error_description") || error)
        );
        return;
    }

    if (!code) {
        if (sessionStorage.getItem("id_token")) {
            await showDashboard();
        }
        return;
    }

    try {
        const verifier = sessionStorage.getItem("pkce_verifier");

        if (!verifier) {
            throw new Error("Login session expired. Please login again.");
        }

        const response = await fetch(
            `${COGNITO_DOMAIN}/oauth2/token`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    grant_type: "authorization_code",
                    client_id: CLIENT_ID,
                    code,
                    redirect_uri: REDIRECT_URI,
                    code_verifier: verifier
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.error_description ||
                result.error ||
                "Token exchange failed"
            );
        }

        sessionStorage.setItem("id_token", result.id_token);
        sessionStorage.setItem("access_token", result.access_token);

        sessionStorage.removeItem("pkce_verifier");

        window.history.replaceState(
            {},
            document.title,
            REDIRECT_URI
        );

        await showDashboard();

    } catch (error) {
        console.error("Cognito callback error:", error);

        sessionStorage.removeItem("id_token");
        sessionStorage.removeItem("access_token");
        sessionStorage.removeItem("pkce_verifier");

        alert("Login error: " + error.message);
    }
}


/* 8. API HELPER */

async function apiRequest(endpoint, options = {}) {
    const token = sessionStorage.getItem("id_token");

    if (!token) throw new Error("Please login again.");

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Authorization": token,
            ...(options.body ? {
                "Content-Type": "application/json"
            } : {}),
            ...options.headers
        }
    });

    const responseText = await response.text();

    let result = {};

    if (responseText) {
        try {
            result = JSON.parse(responseText);
        } catch {
            result = { message: responseText };
        }
    }

    if (!response.ok) {
        throw new Error(
            result.message ||
            result.error ||
            `API request failed (${response.status})`
        );
    }

    return result;
}


/* 9. DISPLAY HELPERS */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getStatusClass(status) {
    const value = String(status || "").toLowerCase();

    if (value === "active" || value === "approved")
        return "app-status app-status-active";

    if (value === "inactive" || value === "rejected")
        return "app-status app-status-inactive";

    if (value === "pending" || value === "pending approval")
        return "app-status app-status-pending";

    return "app-status";
}

function formatDate(value) {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return escapeHTML(value);

    return escapeHTML(
        date.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        })
    );
}


/* 10. ROLE-BASED DASHBOARD */

async function showDashboard() {
    addApplicationStyles();

    const loginSection = document.getElementById("loginSection");
    const employeeSection = document.getElementById("dashboardSection");
    const managerSection = document.getElementById("managerSection");

    if (loginSection) loginSection.style.display = "none";
    if (employeeSection) employeeSection.style.display = "none";
    if (managerSection) managerSection.style.display = "none";

    const oldAdmin = document.getElementById("adminSection");
    if (oldAdmin) oldAdmin.remove();

    try {
        const result = await apiRequest("/profile");
        const employee = result.employee;

        if (!employee || !employee.role) {
            throw new Error("Employee role not found.");
        }

        if (
            String(employee.status || "").toLowerCase() !== "active" &&
            String(employee.status || "").toLowerCase() !== "approved"
        ) {
            sessionStorage.clear();
            throw new Error(
                "Your account is awaiting Admin approval or is inactive."
            );
        }

        const role = employee.role.toLowerCase();

        sessionStorage.setItem("user_role", employee.role);

        if (role === "manager") {
            if (!managerSection)
                throw new Error("Manager dashboard section not found.");

            managerSection.style.display = "block";
            setupManagerNavigation();
            await viewManagerProfile();

        } else if (role === "employee") {
            if (!employeeSection)
                throw new Error("Employee dashboard section not found.");

            employeeSection.style.display = "block";
            await viewProfile();

        } else if (role === "admin") {
            showAdminDashboard(employee);

        } else {
            throw new Error("Dashboard not configured for role: " + employee.role);
        }

    } catch (error) {
        console.error("Dashboard error:", error);

        if (loginSection) loginSection.style.display = "block";
        if (managerSection) managerSection.style.display = "none";
        if (employeeSection) employeeSection.style.display = "none";

        alert("Unable to load dashboard: " + error.message);
    }
}


/* 11. MANAGER NAVIGATION */

function setupManagerNavigation() {
    const managerSection = document.getElementById("managerSection");
    const content = document.getElementById("managerContent");

    if (!managerSection || !content) return;

    let navigation = document.getElementById("managerNavigation");

    if (!navigation) {
        navigation = document.createElement("div");
        navigation.id = "managerNavigation";

        navigation.style.cssText =
            "display:flex;flex-wrap:wrap;gap:12px;margin:20px 0;";

        content.parentNode.insertBefore(navigation, content);
    }

    navigation.innerHTML = `
        <button type="button" onclick="viewManagerProfile()"
            id="managerProfileTab">My Profile</button>

        <button type="button" onclick="viewManagerLeaves()"
            id="managerLeavesTab">Leave Requests</button>

        <button type="button" class="app-danger-button"
            onclick="logout()">Logout</button>
    `;
}

function setManagerActiveTab(activeTab) {
    const profileButton = document.getElementById("managerProfileTab");
    const leavesButton = document.getElementById("managerLeavesTab");

    if (!profileButton || !leavesButton) return;

    profileButton.style.background =
        activeTab === "profile" ? "#2563eb" : "#475569";

    leavesButton.style.background =
        activeTab === "leaves" ? "#2563eb" : "#475569";
}


/* 12. EMPLOYEE PROFILE */

async function viewProfile() {
    const content = document.getElementById("dashboardContent");
    if (!content) return;

    content.innerHTML = "<p>Loading employee profile...</p>";

    try {
        const result = await apiRequest("/profile");
        const employee = result.employee;

        if (!employee) throw new Error("Employee profile not found.");

        content.innerHTML = `
            <h3>My Employee Profile</h3>

            <div class="app-card" style="margin-bottom:20px;">
                <h2 style="color:#1d4ed8;">
                    ${escapeHTML(employee.name || "Employee")}
                </h2>
                <p>${escapeHTML(employee.email || "-")}</p>
            </div>

            <div style="overflow-x:auto;">
                <table><tbody>
                    <tr><th>Employee ID</th>
                        <td>${escapeHTML(employee.employeeId || "-")}</td></tr>
                    <tr><th>Full Name</th>
                        <td>${escapeHTML(employee.name || "-")}</td></tr>
                    <tr><th>Email</th>
                        <td>${escapeHTML(employee.email || "-")}</td></tr>
                    <tr><th>Role</th>
                        <td>${escapeHTML(employee.role || "-")}</td></tr>
                    <tr><th>Account Status</th>
                        <td><span class="${getStatusClass(employee.status)}">
                            ${escapeHTML(employee.status || "-")}</span></td></tr>
                    <tr><th>Created Date</th>
                        <td>${escapeHTML(employee.createdAt || "-")}</td></tr>
                </tbody></table>
            </div>
        `;

    } catch (error) {
        content.textContent = "Profile loading failed: " + error.message;
    }
}

/* 13. MANAGER PROFILE */

async function viewManagerProfile() {
    const content = document.getElementById("managerContent");
    if (!content) return;

    setManagerActiveTab("profile");
    content.innerHTML = "<p>Loading manager profile...</p>";

    try {
        const result = await apiRequest("/profile");
        const manager = result.employee;

        if (!manager) throw new Error("Manager profile not found.");

        content.innerHTML = `
            <div class="app-card">
                <h2>Manager Profile</h2>
                <div style="background:#eff6ff;padding:22px;border-radius:10px;">
                    <h2 style="color:#1d4ed8;">
                        ${escapeHTML(manager.name || "Manager")}
                    </h2>
                    <p>${escapeHTML(manager.email || "-")}</p>
                    <span class="app-status app-status-active">
                        ${escapeHTML(manager.role || "Manager")}
                    </span>
                </div>

                <div style="overflow-x:auto;">
                    <table><tbody>
                        <tr><th>Manager ID</th>
                            <td>${escapeHTML(manager.employeeId || "-")}</td></tr>
                        <tr><th>Full Name</th>
                            <td>${escapeHTML(manager.name || "-")}</td></tr>
                        <tr><th>Email</th>
                            <td>${escapeHTML(manager.email || "-")}</td></tr>
                        <tr><th>Role</th>
                            <td>${escapeHTML(manager.role || "-")}</td></tr>
                        <tr><th>Status</th>
                            <td>${escapeHTML(manager.status || "-")}</td></tr>
                        <tr><th>Created Date</th>
                            <td>${escapeHTML(manager.createdAt || "-")}</td></tr>
                    </tbody></table>
                </div>
            </div>
        `;

    } catch (error) {
        content.textContent = "Manager profile loading failed: " + error.message;
    }
}


/* 14. UPLOAD RESUME */

async function uploadResume() {
    const fileInput = document.getElementById("resumeFile");
    const file = fileInput?.files[0];

    if (!file) return alert("Please select a resume file.");

    const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type))
        return alert("Please upload a PDF, DOC or DOCX file.");

    if (file.size > 5 * 1024 * 1024)
        return alert("File size must be 5 MB or less.");

    try {
        const profileData = await apiRequest("/profile");
        const employeeId = profileData.employee.employeeId;

        const fileContent = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result.split(",")[1]);
            reader.onerror = () => reject(new Error("Unable to read file."));
            reader.readAsDataURL(file);
        });

        const result = await apiRequest("/upload-resume", {
            method: "POST",
            body: JSON.stringify({
                employeeId,
                fileName: file.name,
                fileContent
            })
        });

        alert(result.message || "Resume uploaded successfully!");
        fileInput.value = "";

    } catch (error) {
        alert("Upload failed: " + error.message);
    }
}


/* 15. APPLY FOR LEAVE */

function showLeaveForm() {
    const content = document.getElementById("dashboardContent");
    if (!content) return;

    const today = new Date().toISOString().split("T")[0];

    content.innerHTML = `
        <div class="app-card">
            <h3>Apply for Leave</h3>

            <label>Leave Type</label>
            <select id="leaveType" style="display:block;width:100%;">
                <option value="Casual Leave">Casual Leave</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Earned Leave">Earned Leave</option>
            </select>

            <label>Start Date</label>
            <input type="date" id="startDate" min="${today}"
                style="display:block;width:100%;">

            <label>End Date</label>
            <input type="date" id="endDate" min="${today}"
                style="display:block;width:100%;">

            <label>Reason</label>
            <textarea id="leaveReason" rows="4"
                placeholder="Enter reason"
                style="display:block;width:100%;"></textarea>

            <button onclick="submitLeave()">Submit Leave Request</button>
        </div>
    `;
}


/* 16. SUBMIT LEAVE */

async function submitLeave() {
    const leaveType = document.getElementById("leaveType").value;
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const reason = document.getElementById("leaveReason").value;

    if (!startDate || !endDate || !reason.trim())
        return alert("Please complete all leave details.");

    if (endDate < startDate)
        return alert("End date cannot be before start date.");

    try {
        const result = await apiRequest("/leave-request", {
            method: "POST",
            body: JSON.stringify({ leaveType, startDate, endDate, reason })
        });

        alert(result.message || "Leave request submitted successfully!");

        document.getElementById("dashboardContent").innerHTML = `
            <div class="app-card">
                <h3 style="color:#15803d;">Leave Request Submitted</h3>
                <p>Your request is waiting for Manager approval.</p>
                <button onclick="viewLeaveHistory()">View Leave History</button>
            </div>
        `;

    } catch (error) {
        alert("Leave request failed: " + error.message);
    }
}


/* 17. EMPLOYEE LEAVE HISTORY */

async function viewLeaveHistory() {
    const content = document.getElementById("dashboardContent");
    if (!content) return;

    content.innerHTML = "<p>Loading leave history...</p>";

    try {
        const result = await apiRequest("/employee/leave-history");
        const requests = result.leaveRequests || [];

        if (!Array.isArray(requests))
            throw new Error("Invalid leave history response.");

        if (!requests.length) {
            content.innerHTML = "<h3>My Leave History</h3><p>No leave requests found.</p>";
            return;
        }

        const approved = requests.filter(r =>
            (r.status || "").toLowerCase() === "approved").length;

        const pending = requests.filter(r =>
            (r.status || "").toLowerCase() === "pending").length;

        const rejected = requests.filter(r =>
            (r.status || "").toLowerCase() === "rejected").length;

        let html = `
            <h3>My Leave History</h3>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin-bottom:25px;">
                <div class="app-card"><p>Total Requests</p><h2>${requests.length}</h2></div>
                <div class="app-card"><p>Approved</p><h2 style="color:#15803d;">${approved}</h2></div>
                <div class="app-card"><p>Pending</p><h2 style="color:#b45309;">${pending}</h2></div>
                <div class="app-card"><p>Rejected</p><h2 style="color:#dc2626;">${rejected}</h2></div>
            </div>

            <div style="overflow-x:auto;">
                <table>
                    <thead><tr>
                        <th>Leave Dates</th><th>Leave Type</th>
                        <th>Reason</th><th>Status</th>
                    </tr></thead><tbody>
        `;

        requests.forEach(request => {
            html += `
                <tr>
                    <td>${escapeHTML(request.startDate || "-")} to ${escapeHTML(request.endDate || "-")}</td>
                    <td>${escapeHTML(request.leaveType || "-")}</td>
                    <td>${escapeHTML(request.reason || "-")}</td>
                    <td><span class="${getStatusClass(request.status)}">${escapeHTML(request.status || "-")}</span></td>
                </tr>
            `;
        });

        content.innerHTML = html + "</tbody></table></div>";

    } catch (error) {
        content.textContent = "Leave history failed: " + error.message;
    }
}


/* 18. MANAGER LEAVE REQUESTS */

async function viewManagerLeaves() {
    const content = document.getElementById("managerContent");
    if (!content) return;

    setManagerActiveTab("leaves");
    content.innerHTML = "<p>Loading employee leave requests...</p>";

    try {
        const result = await apiRequest("/manager/leave-requests");
        const requests = result.leaveRequests || [];

        if (!Array.isArray(requests))
            throw new Error("Invalid leave request response.");

        if (!requests.length) {
            content.innerHTML = `
                <div class="app-card">
                    <h3>Employee Leave Requests</h3>
                    <p>No leave requests found.</p>
                </div>`;
            return;
        }

        let html = `
            <h3>Employee Leave Requests</h3>
            <p>Total requests: ${requests.length}</p>
            <div style="overflow-x:auto;">
                <table>
                    <thead><tr>
                        <th>Employee</th><th>Leave Type</th>
                        <th>Dates</th><th>Reason</th><th>Status</th><th>Action</th>
                    </tr></thead><tbody>
        `;

        requests.forEach(request => {
            const pending =
                (request.status || "").toLowerCase() === "pending";

            html += `
                <tr>
                    <td>${escapeHTML(request.employeeEmail || "-")}</td>
                    <td>${escapeHTML(request.leaveType || "-")}</td>
                    <td>${escapeHTML(request.startDate || "-")} to ${escapeHTML(request.endDate || "-")}</td>
                    <td>${escapeHTML(request.reason || "-")}</td>
                    <td><span class="${getStatusClass(request.status)}">${escapeHTML(request.status || "-")}</span></td>
                    <td>
                        ${pending ? `
                            <button onclick="updateLeaveStatus('${escapeHTML(request.leaveId)}','Approve')">Approve</button>
                            <button class="app-danger-button" onclick="updateLeaveStatus('${escapeHTML(request.leaveId)}','Reject')">Reject</button>
                        ` : "No action"}
                    </td>
                </tr>
            `;
        });

        content.innerHTML = html + "</tbody></table></div>";

    } catch (error) {
        content.textContent = "Unable to load leave requests: " + error.message;
    }
}


/* 19. MANAGER APPROVE OR REJECT */

async function updateLeaveStatus(leaveId, action) {
    if (!confirm(`Are you sure you want to ${action.toLowerCase()} this leave request?`))
        return;

    try {
        const result = await apiRequest("/manager/leave-approval", {
            method: "POST",
            body: JSON.stringify({ leaveId, action })
        });

        alert(result.message || "Leave request updated successfully.");
        await viewManagerLeaves();

    } catch (error) {
        alert("Unable to update leave request: " + error.message);
    }
}

/* 20. ADMIN DASHBOARD */

function showAdminDashboard(admin) {
    const existing = document.getElementById("adminSection");
    if (existing) existing.remove();

    const adminSection = document.createElement("section");
    adminSection.id = "adminSection";

    adminSection.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px;">
            <div>
                <h2 style="color:#0f172a;">Admin Dashboard</h2>
                <p style="color:#64748b;margin:8px 0 20px;">
                    Welcome, ${escapeHTML(admin.name || "Administrator")}
                </p>
            </div>
            <button class="app-danger-button" onclick="logout()">Logout</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:25px;">
            <button onclick="viewAdminUsers()">User Management</button>
            <button onclick="showAdminUpdateForm()">Update User</button>
            <button onclick="viewAdminAuditLogs()">Audit Logs</button>
        </div>

        <div id="adminContent" class="app-card" style="overflow-x:auto;">
            <p>Loading Admin Dashboard...</p>
        </div>
    `;

    document.body.appendChild(adminSection);
    viewAdminUsers();
}


/* 21. ADMIN USER MANAGEMENT */

async function viewAdminUsers() {
    const content = document.getElementById("adminContent");
    if (!content) return;

    content.innerHTML = "<p>Loading employee records...</p>";

    try {
        const result = await apiRequest("/admin/users");

        const users = Array.isArray(result)
            ? result
            : (result.employees || result.users || result.items || []);

        if (!Array.isArray(users))
            throw new Error("Unexpected user list response.");

        if (!users.length) {
            content.innerHTML = "<h3>User Management</h3><p>No users found.</p>";
            return;
        }

        const pendingCount = users.filter(user =>
            String(user.status || "").toLowerCase() === "pending approval"
        ).length;

        let html = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
                <div>
                    <h3>User Management</h3>
                    <p>Total users: <strong>${users.length}</strong></p>
                    <p>Pending approvals: <strong style="color:#b45309;">${pendingCount}</strong></p>
                </div>
                <button type="button" onclick="viewAdminUsers()">Refresh</button>
            </div>
            <div style="overflow-x:auto;">
                <table>
                    <thead><tr>
                        <th>Employee ID</th><th>Name</th>
                        <th>Email</th><th>Role</th><th>Status</th><th>Action</th>
                    </tr></thead><tbody>
        `;

        users.forEach(user => {
            const isPending =
                String(user.status || "").toLowerCase() === "pending approval";

            html += `
                <tr>
                    <td>${escapeHTML(user.employeeId || "-")}</td>
                    <td>${escapeHTML(user.name || "-")}</td>
                    <td>${escapeHTML(user.email || "-")}</td>
                    <td>${escapeHTML(user.role || "-")}</td>
                    <td><span class="${getStatusClass(user.status)}">${escapeHTML(user.status || "-")}</span></td>
                    <td>
                        ${isPending ? `
                            <button type="button"
                                data-admin-status="Active"
                                data-employee-id="${escapeHTML(user.employeeId || "")}">
                                Approve
                            </button>
                            <button type="button"
                                class="app-danger-button"
                                data-admin-status="Rejected"
                                data-employee-id="${escapeHTML(user.employeeId || "")}">
                                Reject
                            </button>
                        ` : "—"}
                    </td>
                </tr>
            `;
        });

        content.innerHTML = html + "</tbody></table></div>";

        content.querySelectorAll("[data-admin-status]").forEach(button => {
            button.addEventListener("click", () => {
                updateAdminEmployeeStatus(
                    button.dataset.employeeId,
                    button.dataset.adminStatus
                );
            });
        });

    } catch (error) {
        content.textContent = "Unable to load users: " + error.message;
    }
}


/* 22.1 ADMIN APPROVE OR REJECT EMPLOYEE */

async function updateAdminEmployeeStatus(employeeId, status) {
    if (!employeeId) {
        alert("Employee ID is missing.");
        return;
    }

    const action = status === "Active" ? "approve" : "reject";

    if (!confirm(`Are you sure you want to ${action} this employee?`)) {
        return;
    }

    try {
        const result = await apiRequest("/admin/update-user", {
            method: "PUT",
            body: JSON.stringify({
                employeeId,
                status
            })
        });

        alert(
            result.message ||
            (status === "Active"
                ? "Employee approved successfully."
                : "Employee rejected successfully.")
        );

        await viewAdminUsers();

    } catch (error) {
        alert("Unable to update employee status: " + error.message);
    }
}


/* 22. ADMIN UPDATE USER FORM */

function showAdminUpdateForm() {
    const content = document.getElementById("adminContent");
    if (!content) return;

    content.innerHTML = `
        <h3>Update Employee</h3>

        <label>Employee ID</label>
        <input type="text" id="adminEmployeeId"
            placeholder="Enter Employee ID"
            style="display:block;width:100%;max-width:450px;">

        <label>New Role</label>
        <select id="adminNewRole" style="display:block;width:100%;max-width:450px;">
            <option value="Employee">Employee</option>
            <option value="Manager">Manager</option>
            <option value="Admin">Admin</option>
        </select>

        <label>Account Status</label>
        <select id="adminNewStatus" style="display:block;width:100%;max-width:450px;">
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending Approval">Pending Approval</option>
            <option value="Rejected">Rejected</option>
        </select>

        <button onclick="updateAdminUser()">Update User</button>
        <button class="app-secondary-button" onclick="viewAdminUsers()">Back to Users</button>
    `;
}


/* 23. ADMIN UPDATE USER */

async function updateAdminUser() {
    const employeeId = document.getElementById("adminEmployeeId").value.trim();
    const role = document.getElementById("adminNewRole").value;
    const status = document.getElementById("adminNewStatus").value;

    if (!employeeId) return alert("Please enter Employee ID.");

    if (!confirm("Are you sure you want to update this user?")) return;

    try {
        const result = await apiRequest("/admin/update-user", {
            method: "PUT",
            body: JSON.stringify({ employeeId, role, status })
        });

        alert(result.message || "User updated successfully.");
        await viewAdminUsers();

    } catch (error) {
        alert("Unable to update user: " + error.message);
    }
}

/* 24. ADMIN AUDIT LOG FORM */

function showAdminAuditForm() {
    const content = document.getElementById("adminContent");
    if (!content) return;

    content.innerHTML = `
        <h3>Create Audit Log</h3>
        <p>Record an administrative activity.</p>

        <label>Action</label>
        <input type="text" id="auditAction"
            placeholder="Example: Employee status updated"
            style="display:block;width:100%;max-width:500px;">

        <label>Details</label>
        <textarea id="auditDetails" rows="5"
            placeholder="Enter activity details"
            style="display:block;width:100%;max-width:500px;"></textarea>

        <button onclick="submitAdminAuditLog()">Save Audit Log</button>
        <button class="app-secondary-button" onclick="viewAdminAuditLogs()">Back to Audit History</button>
    `;
}


/* 25. SAVE AUDIT LOG */

async function submitAdminAuditLog() {
    const action = document.getElementById("auditAction").value.trim();
    const details = document.getElementById("auditDetails").value.trim();

    if (!action || !details)
        return alert("Please enter both action and details.");

    try {
        const result = await apiRequest("/audit-logs", {
            method: "POST",
            body: JSON.stringify({ action, details })
        });

        alert(result.message || "Audit log saved successfully.");
        await viewAdminAuditLogs();

    } catch (error) {
        alert("Unable to save audit log: " + error.message);
    }
}


/* 26. VIEW AUDIT LOG HISTORY */

async function viewAdminAuditLogs() {
    const content = document.getElementById("adminContent");
    if (!content) return;

    content.innerHTML = "<p>Loading audit log history...</p>";

    try {
        const result = await apiRequest("/admin/audit-logs");

        const logs = Array.isArray(result)
            ? result
            : (result.logs || result.auditLogs || result.items || []);

        if (!Array.isArray(logs))
            throw new Error("Invalid audit log response.");

        let html = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
                <div>
                    <h3>Audit Log History</h3>
                    <p>Total records: ${logs.length}</p>
                </div>
                <div>
                    <button onclick="viewAdminAuditLogs()">Refresh</button>
                    <button onclick="showAdminAuditForm()">Create Audit Log</button>
                </div>
            </div>
        `;

        if (!logs.length) {
            content.innerHTML = html + "<p>No audit logs found.</p>";
            return;
        }

        html += `
            <div style="overflow-x:auto;">
                <table>
                    <thead><tr>
                        <th>Action</th><th>Performed By</th>
                        <th>Details</th><th>Date &amp; Time</th>
                    </tr></thead><tbody>
        `;

        logs.forEach(log => {
            html += `
                <tr>
                    <td><strong>${escapeHTML(log.action || "-")}</strong></td>
                    <td>${escapeHTML(log.performedBy || "-")}</td>
                    <td>${escapeHTML(log.details || "-")}</td>
                    <td>${formatDate(log.timestamp || log.createdAt)}</td>
                </tr>
            `;
        });

        content.innerHTML = html + "</tbody></table></div>";

    } catch (error) {
        content.innerHTML = `
            <h3>Audit Log History</h3>
            <p style="color:#dc2626;">Unable to load audit logs: ${escapeHTML(error.message)}</p>
            <button onclick="viewAdminAuditLogs()">Try Again</button>
            <button onclick="showAdminAuditForm()">Create Audit Log</button>
        `;
    }
}


/* 27. LOGOUT */

function logout() {
    sessionStorage.clear();

    const employeeSection = document.getElementById("dashboardSection");
    const managerSection = document.getElementById("managerSection");
    const adminSection = document.getElementById("adminSection");
    const loginSection = document.getElementById("loginSection");

    if (employeeSection) employeeSection.style.display = "none";
    if (managerSection) managerSection.style.display = "none";
    if (adminSection) adminSection.remove();
    if (loginSection) loginSection.style.display = "block";

    window.location.href =
        `${COGNITO_DOMAIN}/logout` +
        `?client_id=${encodeURIComponent(CLIENT_ID)}` +
        `&logout_uri=${encodeURIComponent(REDIRECT_URI)}`;
}


/* 28. START APPLICATION */

addApplicationStyles();
addRegisterButton();
handleCognitoCallback();
