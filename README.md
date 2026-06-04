# ShopSphere – Serverless E-Commerce Platform

## Overview

ShopSphere is a full-stack serverless e-commerce application built using AWS cloud services and Terraform. The application demonstrates modern cloud-native architecture by combining a React frontend with a microservices-based backend powered by AWS Lambda and API Gateway.

The platform allows users to browse products, create accounts, manage carts, place orders, manage shipping information, view order history, and perform inventory management through dedicated customer and admin interfaces.

The entire infrastructure is provisioned using Infrastructure as Code (IaC) with Terraform and deployed on AWS.

---

# Live Architecture

```text
                           ┌─────────────────┐
                           │    Browser      │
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
        ┌───────────────┬───────────┼───────────┬───────────────┐
        │               │           │           │               │
        ▼               ▼           ▼           ▼               ▼
 ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
 │ Product    │ │ Auth       │ │ Cart       │ │ Order      │
 │ Service    │ │ Service    │ │ Service    │ │ Service    │
 └─────┬──────┘ └─────┬──────┘ └─────┬──────┘ └─────┬──────┘
       │              │              │              │
       └──────────────┴──────┬───────┴──────────────┘
                             ▼
               ┌───────────────────────────────┐
               │        DynamoDB Tables        │
               │                               │
               │ • Products                    │
               │ • Users                       │
               │ • Cart                        │
               │ • Orders                      │
               └───────────────────────────────┘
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

## Inventory Management

The platform includes inventory tracking for every product.

Each product stores:

```json
{
  "id": "101",
  "name": "Bluetooth Headphones",
  "category": "Electronics",
  "price": 2999,
  "stock": 15,
  "image": ""
}
```

### Inventory Rules

* Products with stock = 0 are marked as Out Of Stock
* Out-of-stock products cannot be added to cart
* Low stock products display warning indicators
* Orders are validated against available inventory
* Successful purchases automatically reduce inventory stock

### Customer Experience

Users can see:

* In Stock
* Low Stock Warning
* Out Of Stock Status

before attempting a purchase.

---

## Admin Dashboard

A dedicated admin portal is available for administrators.

Admin users can:

* Create products
* Update product information
* Manage inventory stock
* Delete products
* Monitor inventory levels

### Inventory Monitoring

Products are categorized automatically:

* Healthy Stock (>10)
* Low Stock (≤10)
* Critical Stock (<5)

### Dashboard Analytics

The admin dashboard provides:

* Total Products
* Total Inventory Units
* Low Stock Product Count
* Critical Stock Product Count

### Validation

The platform prevents:

* Duplicate Product IDs
* Ordering out-of-stock products
* Unauthorized product modifications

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

### Business Logic

* Orders are linked to authenticated users
* Cart is automatically updated after successful purchase
* Purchased items are removed from cart
* Remaining items stay in cart
* Inventory is reduced after successful order placement
* Out-of-stock products cannot be purchased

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

# Role-Based Access Control (RBAC)

The platform supports two user roles:

## User

Can:

* Browse products
* Manage cart
* Place orders
* View order history
* Manage profile information

## Admin

Can:

* Create products
* Update products
* Delete products
* Manage inventory stock
* View inventory analytics

Administrative functionality is hidden from normal users and protected through backend authorization checks.

---

# DynamoDB Tables

## Products Table

Stores:

```json
{
  "id": "101",
  "name": "Bluetooth Headphones",
  "category": "Electronics",
  "price": 2999,
  "stock": 15,
  "image": ""
}
```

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
* Role-Based Access Control (RBAC)
* Admin-only product management APIs
* Inventory modification restricted to administrators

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
* Inventory Management Systems
* Role-Based Access Control (RBAC)
* Multi-Service Communication
* Cloud-Based E-Commerce Design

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
* Sales Analytics Dashboard
* Inventory Forecasting
* Product Recommendation Engine

---

# Screenshots

| Landing Page                      | Products Page                      |
| --------------------------------- | ---------------------------------- |
| ![](screenshots/Landing_page.png) | ![](screenshots/Products_page.png) |

| Cart Page                      | Orders Page                      |
| ------------------------------ | -------------------------------- |
| ![](screenshots/Cart_page.png) | ![](screenshots/Orders_page.png) |

| Admin Dashboard                      | Login Page                      |
| ------------------------------------ | ------------------------------- |
| ![](screenshots/Admin_dashboard.png) | ![](screenshots/Login_page.png) |

---

# Author

**Venisha M**

B.Tech Information Technology

---

# License

This project is developed for educational and learning purposes.
