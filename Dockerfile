# Use the latest LTS version of Node on Alpine Linux
FROM node:lts-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first (for better build caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app
COPY . .

# Build the TypeScript code
RUN npm run build

# Expose app port
EXPOSE 5005

# Default command to run your app
CMD ["node", "dist/index.js"]
