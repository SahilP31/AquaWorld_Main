# Stage 1: Build the React client application
FROM node:18-alpine AS client-build

WORKDIR /app/client

# Copy package.json and package-lock.json to install dependencies
COPY client/package*.json ./
RUN npm install

# Copy the rest of the application code
COPY client .

# Build the React app for production
RUN npm run build

# Stage 2: Prepare the server and bundle the final image
FROM node:18-alpine

WORKDIR /app

# Copy the server's package.json to install dependencies
COPY server/package*.json ./server/

# Navigate to the server directory and install dependencies
WORKDIR /app/server
RUN npm install

# Copy the rest of the server code
COPY server/ .

# Copy the built client files from the 'client-build' stage
# The 'build' directory contains the optimized static assets
COPY --from=client-build /app/client/build ./client/build

# Install PM2 globally to manage both processes
RUN npm install -g pm2

# Expose the ports for both your client and server
EXPOSE 3000

# Use PM2 to run both client and server concurrently
# The 'npm run dev' script in your server folder is assumed to start both
CMD ["pm2-runtime", "npm", "--", "run", "dev"]