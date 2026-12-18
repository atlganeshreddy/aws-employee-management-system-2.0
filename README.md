# AWS Cloud-Based Employee Management System 2.0

A serverless employee management application built with AWS services.

## Features

- Employee, Manager, and Admin portals
- Cognito-based user authentication
- Employee profile and resume upload
- Leave request, approval/rejection, and leave history
- Admin user management and audit log viewing/creation

## Architecture

- Amazon CloudFront: frontend delivery and HTTPS custom domain
- Amazon S3: private frontend hosting origin and private resume storage
- Amazon Cognito: user authentication and JWT tokens
- Amazon API Gateway (HTTP API): backend API endpoints and JWT authorization
- AWS Lambda: application business logic
- Amazon DynamoDB: employee, leave request, and audit log data
- Amazon CloudWatch: Lambda execution logs
- Amazon Route 53: DNS hosted zone and custom-domain records
- AWS Certificate Manager (ACM): public TLS certificate for CloudFront

See [docs/architecture.md](docs/architecture.md).

## Repository layout

```text
frontend/   Frontend files (index.html, style.css, app.js)
lambda/     One folder per Lambda function, containing its handler source
docs/       Architecture and deployment documentation
```

## Before uploading source code

Copy the exact, tested files from your working project into this repository:

- `frontend/index.html`
- `frontend/style.css`
- `frontend/app.js`
- Each Lambda function's deployed Python source into its matching `lambda/<function-name>/` folder.

Do not replace working code with sample code.

## Configuration and security

- Never commit Cognito tokens, passwords, AWS access keys, private keys, `.env` files, or credentials.
- The frontend may contain public configuration values such as Cognito app client ID and API URL; never include a Cognito client secret.
- Review every file before making the repository public.
- Do not commit employee personal information, resume files, database exports, or real audit-log records.

## Deployment summary

1. Upload frontend files to the private S3 frontend bucket.
2. Create a CloudFront invalidation after frontend changes.
3. Deploy Lambda source updates to the corresponding functions.
4. Keep API Gateway routes and Cognito JWT authorizer configuration aligned with the application.
5. Verify employee, manager, and admin workflows after deployment.

## AWS resources used

- Frontend S3 bucket: `employee-management-2-frontend`
- Resume S3 bucket: `employee-management-2-resumes`
- CloudFront distribution domain: `d1sbl4nzrgq1dd.cloudfront.net`
- Custom domain: `atlaganeshreddycloud.online`
- AWS region for application services: `ap-south-1`
- ACM certificate region for CloudFront: `us-east-1`

Review these values before publishing if you prefer not to disclose infrastructure identifiers publicly.
