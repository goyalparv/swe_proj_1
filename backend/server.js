// server.js
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// 1. Authentication Module
app.post('/api/auth/login', async (req, res) => {
    const result = await userLoginService(req.body);
    res.json(result);
});

app.post('/api/auth/reset-password', async (req, res) => {
    const result = await passwordResetService(req.body);
    res.json(result);
});

app.post('/api/auth/session-management', async (req, res) => {
    const result = await sessionManagementService(req.body);
    res.json(result);
});

app.post('/api/auth/account-lockout', async (req, res) => {
    const result = await accountLockoutService(req.body);
    res.json(result);
});

app.post('/api/auth/rbac', async (req, res) => {
    const result = await rbacService(req.body);
    res.json(result);
});

// 2. Course Management Module
app.get('/api/course/timetable/:rollNo', async (req, res) => {
    const result = await timetableService(req.params.rollNo);
    res.json(result);
});

app.put('/api/course/update', async (req, res) => {
    const result = await courseUpdateService(req.body);
    res.json(result);
});

app.post('/api/course/data-change', async (req, res) => {
    const result = await dataChangeRequestService(req.body);
    res.json(result);
});

app.post('/api/course/certificate', async (req, res) => {
    const result = await certificateRequestService(req.body);
    res.json(result);
});

app.post('/api/course/idcard', async (req, res) => {
    const result = await idCardService(req.body);
    res.json(result);
});

app.post('/api/course/fee-payment', async (req, res) => {
    const result = await feePaymentService(req.body);
    res.json(result);
});

// 3. Academic Records Module
app.get('/api/academic/profile/:rollNo', async (req, res) => {
    const result = await studentProfileService(req.params.rollNo);
    res.json(result);
});

app.get('/api/academic/records/:rollNo', async (req, res) => {
    const result = await academicRecordService(req.params.rollNo);
    res.json(result);
});

app.get('/api/academic/exams/:rollNo', async (req, res) => {
    const result = await examScheduleService(req.params.rollNo);
    res.json(result);
});

app.post('/api/academic/vault', async (req, res) => {
    const result = await documentVaultService(req.body);
    res.json(result);
});

app.post('/api/academic/notify', async (req, res) => {
    const result = await notificationService(req.body);
    res.json(result);
});

// 4. Assignment Portal Module
app.post('/api/assignment/event-registration', async (req, res) => {
    const result = await eventRegistrationService(req.body);
    res.json(result);
});

app.post('/api/assignment/event-publish', async (req, res) => {
    const result = await eventPublishingService(req.body);
    res.json(result);
});

app.post('/api/assignment/marketplace', async (req, res) => {
    const result = await marketplaceService(req.body);
    res.json(result);
});

app.post('/api/assignment/complaints-portal', async (req, res) => {
    const result = await complaintsPortalService(req.body);
    res.json(result);
});

app.post('/api/assignment/gatelog-qr', async (req, res) => {
    const result = await gateLogQRService(req.body);
    res.json(result);
});

app.post('/api/assignment/cab-sharing', async (req, res) => {
    const result = await cabSharingService(req.body);
    res.json(result);
});

// 5. Hostel Management Module
app.post('/api/hostel/leave-application', async (req, res) => {
    const result = await leaveApplicationService(req.body);
    res.json(result);
});

app.post('/api/hostel/transfer', async (req, res) => {
    const result = await hostelTransferService(req.body);
    res.json(result);
});

app.post('/api/hostel/mess-subscription', async (req, res) => {
    const result = await messSubscriptionService(req.body);
    res.json(result);
});

app.post('/api/hostel/mess-rebate', async (req, res) => {
    const result = await messRebateService(req.body);
    res.json(result);
});

app.post('/api/hostel/mess-feedback', async (req, res) => {
    const result = await messFeedbackService(req.body);
    res.json(result);
});

app.post('/api/hostel/laundry-qr', async (req, res) => {
    const result = await laundryQRService(req.body);
    res.json(result);
});

app.post('/api/hostel/policy-window', async (req, res) => {
    const result = await policyWindowService(req.body);
    res.json(result);
});

app.post('/api/hostel/room-cleaning', async (req, res) => {
    const result = await roomCleaningService(req.body);
    res.json(result);
});

// 6. Complaint System Module
app.post('/api/complaint/submit', async (req, res) => {
    const result = await complaintSubmissionService(req.body);
    res.json(result);
});

app.post('/api/complaint/assign', async (req, res) => {
    const result = await complaintAssignmentService(req.body);
    res.json(result);
});

app.get('/api/complaint/track/:id', async (req, res) => {
    const result = await complaintTrackingService(req.params.id);
    res.json(result);
});

app.put('/api/complaint/status-update', async (req, res) => {
    const result = await complaintStatusUpdateService(req.body);
    res.json(result);
});

app.post('/api/complaint/feedback', async (req, res) => {
    const result = await feedbackService(req.body);
    res.json(result);
});

// 7. Testing Team Modules
app.post('/api/test/integration', async (req, res) => {
    const result = await integrationTestService(req.body);
    res.json(result);
});

app.post('/api/test/unit', async (req, res) => {
    const result = await unitTestService(req.body);
    res.json(result);
});

app.post('/api/test/performance', async (req, res) => {
    const result = await performanceTestService(req.body);
    res.json(result);
});

app.post('/api/test/security', async (req, res) => {
    const result = await securityTestService(req.body);
    res.json(result);
});

app.post('/api/test/regression', async (req, res) => {
    const result = await regressionTestService(req.body);
    res.json(result);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});