# System Architecture

The application follows a serverless architecture using AWS services.

## Flow
1. User accesses frontend hosted on Amazon S3
2. Requests are sent to API Gateway
3. API Gateway invokes AWS Lambda
4. Lambda executes business logic
5. Data is stored in DynamoDB
6. Logs are captured using CloudWatch

## Benefits
- No server management
- Automatic scaling
- Pay-as-you-go pricing
- High availability
