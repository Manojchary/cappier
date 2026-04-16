# Use a lightweight Node.js 20 image
FROM node:20-slim

# Set working directory
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install only production dependencies
RUN npm install

# Copy source code
COPY . .

# Build the TypeScript project
RUN npm run build

# Expose the API port
EXPOSE 4000

# Start the server
CMD ["npm", "start"]
