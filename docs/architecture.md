# System Architecture

## Request flow

1. A user opens the application through the CloudFront distribution/custom domain.
2. CloudFront serves the frontend from the private S3 origin using Origin Access Control.
3. Amazon Cognito authenticates users and issues JWT tokens.
4. The frontend sends authorized requests to API Gateway.
5. API Gateway validates JWTs using the Cognito JWT authorizer.
6. API Gateway invokes the relevant Lambda function.
7. Lambda reads or writes application data in DynamoDB.
8. Resume upload functionality stores files in the private resume S3 bucket.
9. Lambda execution logs are available in CloudWatch Logs.

## Main AWS services

| Layer | AWS service | Responsibility |
|---|---|---|
| DNS | Route 53 | Domain DNS records |
| TLS | ACM | Public certificate used by CloudFront |
| Delivery | CloudFront | HTTPS delivery and caching |
| Frontend storage | S3 | Private frontend origin |
| Authentication | Cognito | Sign-in and JWT tokens |
| API | API Gateway HTTP API | Routes, CORS, JWT authorization |
| Compute | Lambda | Backend business logic |
| Database | DynamoDB | Employee, leave, and audit data |
| File storage | S3 | Private resume objects |
| Logging | CloudWatch Logs | Lambda logs |

## API routes

| Method | Route | Function |
|---|---|---|
| POST | `/register` | employee-register |
| GET | `/profile` | employee-profile |
| POST | `/upload-resume` | employee-resume-upload |
| POST | `/leave-request` | employee-leave-request |
| POST | `/manager/leave-approval` | manager-leave-approval |
| GET | `/manager/leave-requests` | manager-leave-list |
| GET | `/employee/leave-history` | employee-leave-history |
| GET | `/admin/users` | admin-user-management |
| PUT | `/admin/update-user` | admin-update-user |
| POST | `/audit-logs` | admin-audit-logs |
| GET | `/admin/audit-logs` | admin-audit-log-list |

## DynamoDB tables

- `Employees` — partition key `employeeId` (String)
- `LeaveRequests` — partition key `leaveId` (String)
- `AuditLogs` — partition key `auditID` (String)

## Security notes

- Keep S3 buckets private.
- Use CloudFront Origin Access Control for the frontend origin.
- Keep the resume bucket private.
- Protect authenticated API routes with the Cognito JWT authorizer.
- Grant Lambda only the permissions required for the application.
- Never publish tokens, secrets, private keys, resumes, or real employee records in GitHub.
