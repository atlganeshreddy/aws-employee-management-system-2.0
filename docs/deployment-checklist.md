# Deployment and final test checklist

## Frontend
- [ ] `index.html`, `style.css`, and `app.js` are present.
- [ ] Frontend S3 bucket remains private.
- [ ] CloudFront serves the latest frontend version.
- [ ] HTTPS custom domain loads.

## Authentication and APIs
- [ ] Employee login works.
- [ ] Manager login works.
- [ ] Admin login works.
- [ ] Cognito callback/logout URLs match the application domain.
- [ ] API Gateway CORS allows the application origin.
- [ ] JWT authorizer protects the intended routes.

## Employee workflow
- [ ] View profile.
- [ ] Upload a resume.
- [ ] Submit a leave request.
- [ ] View leave history.

## Manager workflow
- [ ] View leave requests.
- [ ] Approve a leave request.
- [ ] Reject a leave request.

## Admin workflow
- [ ] View users.
- [ ] Update a user's status.
- [ ] View audit logs.
- [ ] Create an audit log entry.

## Security
- [ ] No tokens, passwords, private keys, credentials, resumes, or real personal data are committed.
- [ ] Review repository visibility before publishing.
