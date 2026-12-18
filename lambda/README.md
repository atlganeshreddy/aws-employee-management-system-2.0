# Lambda source

Create one folder per deployed Lambda function and place its deployed handler source in that folder.

Expected function folders:

- employee-register
- employee-profile
- employee-login (currently unused; Cognito handles login)
- employee-resume-upload
- employee-leave-request
- manager-leave-approval
- manager-leave-list
- employee-leave-history
- admin-user-management
- admin-update-user
- admin-audit-logs
- admin-audit-log-list

Keep dependencies and deployment instructions with the relevant function when needed. Never commit credentials or real employee data.
