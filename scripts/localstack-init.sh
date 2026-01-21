#!/bin/bash

# LocalStack S3 initialization script
# This script runs when LocalStack container starts

echo "Initializing LocalStack S3..."

# Wait for S3 to be ready
sleep 5

# Create S3 bucket
awslocal s3 mb s3://insurewise-media --region us-east-1

# Enable versioning
awslocal s3api put-bucket-versioning \
  --bucket insurewise-media \
  --versioning-configuration Status=Enabled

# Set bucket permissions
awslocal s3api put-bucket-policy \
  --bucket insurewise-media \
  --policy '{
    "Version": "2012-10-17",
    "Statement": [
      {
        "Effect": "Allow",
        "Principal": "*",
        "Action": ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"],
        "Resource": "arn:aws:s3:::insurewise-media/*"
      }
    ]
  }'

# List buckets to verify
awslocal s3 ls

echo "✓ LocalStack S3 initialized"
