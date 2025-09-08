FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the app
RUN npm run build

# Final stage - just copy the build output
FROM alpine:3.18

# Create directory for build output
WORKDIR /app

# Copy built files from builder stage
COPY --from=builder /app/build ./build

# Keep container running
CMD ["tail", "-f", "/dev/null"]