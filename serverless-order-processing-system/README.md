# Serverless Order Processing System

A fully serverless order processing solution built with AWS services that orchestrates multi-step workflows for handling orders from validation through delivery.

## Features

- **API-Driven Order Intake**: REST API receives and initiates order processing
- **Orchestrated Workflows**: AWS Step Functions coordinates multiple Lambda functions
- **Order Validation**: Validates order data and inventory availability
- **Payment Processing**: Secure payment transaction handling
- **Inventory Management**: Real-time inventory updates
- **Customer Notifications**: Automated confirmation messages
- **Error Handling**: Built-in retry logic and error handling
- **Comprehensive Logging**: CloudWatch integration for monitoring

## Tech Stack

- **AWS Lambda** - Serverless compute (Node.js runtime)
- **AWS Step Functions** - Workflow orchestration
- **API Gateway** - REST API endpoint
- **DynamoDB** - NoSQL database for orders and inventory
- **AWS SAM** - Infrastructure as Code deployment

## Architecture

```
Client
    ↓
API Gateway
    ↓
CreateOrder Lambda
    ↓
Step Function
     ├── ValidateOrder Lambda
     ├── ProcessPayment Lambda
     ├── UpdateInventory Lambda
     └── SendNotification Lambda
```

## Getting Started

[Add deployment instructions]

## Project Structure

```
serverless-order-processing-system/
├── src/
│   ├── createOrder/
│   ├── validateOrder/
│   ├── processPayment/
│   ├── updateInventory/
│   └── sendNotification/
│
├── infrastructure/
│   ├── template.yaml
│   └── stateMachine.asl.json
│
├── package.json
└── README.md
```

