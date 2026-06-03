# ShopSphere – Serverless E-Commerce Platform

## Overview

ShopSphere is a full-stack serverless e-commerce application built using AWS cloud services and Terraform. The application demonstrates modern cloud-native architecture by combining a React frontend with a microservices-based backend powered by AWS Lambda and API Gateway.

The platform allows users to browse products, create accounts, manage carts, place orders, manage shipping information, and view order history through a responsive web interface.

The entire infrastructure is provisioned using Infrastructure as Code (IaC) with Terraform and deployed on AWS.

---

# Live Architecture

```text
                ┌─────────────────┐
                │     Browser     │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │   CloudFront    │
                │      CDN        │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │       S3        │
                │ React Frontend  │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │   API Gateway   │
                │    HTTP APIs    │
                └────────┬────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
 ┌────────────┐   ┌────────────┐   ┌────────────┐
 │ Auth       │   │ Cart       │   │ Order      │
 │ Service    │   │ Service    │   │ Service    │
 └─────┬──────┘   └─────┬──────┘   └─────┬──────┘
       │                │                │
       ▼                ▼                ▼
 ┌───────────────────────────────────────────┐
 │              DynamoDB Tables              │
 │                                           │
 │ • Users                                   │
 │ • Cart                                    │
 │ • Orders                                  │
 └───────────────────────────────────────────┘
```

---

# Technology Stack

## Frontend

* React (Vite)
* React Router DOM
* Custom CSS
* Responsive Design

## Backend

* Node.js
* AWS Lambda
* API Gateway (HTTP API)
* JWT Authentication

## Database

* Amazon DynamoDB

## Cloud & Infrastructure

* Amazon S3
* Amazon CloudFront
* AWS IAM
* Terraform

---

# Core Features

## Authentication

* User Registration
* User Login
* JWT Token Generation
* Protected Routes
* Secure Logout
* Password Validation
* Duplicate Account Prevention

### Password Rules

Passwords must contain:

* Minimum 8 characters
* One uppercase letter
* One lowercase letter
* One number
* One special character

---

## Product Management

Users can:

* View all products
* Search products by name
* Filter products by category
* Filter products by price range
* Browse products through a responsive grid layout

---

## Cart Management

Users can:

* Add products to cart
* Remove products from cart
* View all cart items
* Order individual products
* Order all products in cart

Features include:

* Toast notifications
* Empty cart state
* Cart item counter

---

## Order Management

Users can:

* Place orders
* View order history
* Cancel existing orders
* Store shipping address with orders
* View total order amount

Business Logic:

* Orders are linked to authenticated users
* Cart is automatically updated after successful purchase
* Purchased items are removed from cart
* Remaining items stay in cart

---

## User Profile

Authenticated users can:

* View profile information
* View registered email
* View username
* View account statistics
* View total orders
* View cart item count
* Manage shipping address

---

## Landing Page

The application includes a dedicated landing page with:

* Product browsing access
* Login access
* Registration access
* Feature highlights
* Interactive UI animations

---

# DynamoDB Tables

## Users Table

Stores:

```json
{
  "email": "user@example.com",
  "username": "john",
  "passwordHash": "...",
  "address": {
    "fullName": "John Doe",
    "phone": "9876543210",
    "line1": "Street Address",
    "city": "City",
    "state": "State",
    "pincode": "600001"
  }
}
```

## Cart Table

Stores:

```json
{
  "userId": "user@example.com",
  "items": ["101", "102"]
}
```

## Orders Table

Stores:

```json
{
  "orderId": "1780478063160",
  "userId": "user@example.com",
  "items": ["101"],
  "totalAmount": 499,
  "shippingAddress": {
    "fullName": "John Doe",
    "phone": "9876543210",
    "line1": "Street Address",
    "city": "City",
    "state": "State",
    "pincode": "600001"
  }
}
```

---

# Infrastructure as Code

All AWS resources are provisioned using Terraform.

Terraform manages:

* S3 Bucket
* CloudFront Distribution
* API Gateway
* Lambda Functions
* IAM Roles
* IAM Policies
* DynamoDB Tables
* Route Integrations
* Environment Variables

---

# Deployment

## Backend Deployment

```bash
cd serverless-backend/terraform

terraform init

terraform plan

terraform apply
```

---

## Frontend Build

```bash
cd frontend

npm install

npm run build
```

---

## Frontend Deployment

```bash
.\deploy.ps1
```

The deployment script:

1. Builds the React application
2. Uploads build files to S3
3. Invalidates CloudFront cache
4. Makes the latest version available globally

---

# Security

Implemented security measures:

* JWT-based authentication
* Password hashing
* Protected API endpoints
* Route authorization
* Token verification middleware
* User-specific order and cart access

---

# Key Learnings

Through this project I gained hands-on experience with:

* Serverless Architecture
* Microservices Design
* AWS Lambda Development
* API Gateway Integration
* DynamoDB Data Modeling
* JWT Authentication
* Infrastructure as Code (Terraform)
* CloudFront CDN Configuration
* S3 Static Hosting
* End-to-End Cloud Deployment

---

# Future Enhancements

* Amazon SNS Notifications
* Product Ratings & Reviews
* Product Images from S3
* Pagination
* Wishlist Feature
* Payment Gateway Integration
* CI/CD Pipeline using GitHub Actions
* AWS Cognito Authentication
* Event-Driven Architecture

---

# Screenshots

| Landing Page | Products Page |
|--------------|---------------|
| ![](screenshots/Landing_page.png) | ![](screenshots/Products_page.png) |

| Cart Page | Orders Page |
|-----------|-------------|
| ![](screenshots/Cart_page.png) | ![](screenshots/Orders_page.png) |

| Login Page |
|------------|
| ![](screenshots/Login_page.png) |

---

# Author

**Venisha M**

B.Tech Information Technology

---

# License

This project is developed for educational and learning purposes.
