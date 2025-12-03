
FROM node:lts
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Expose app port
EXPOSE 5005

# Default command to run your app
CMD ["node", "dist/index.js"]
