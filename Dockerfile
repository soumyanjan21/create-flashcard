    FROM node:alpine

    WORKDIR /app

    COPY package*.json ./
    RUN npm install

    COPY . .

    # For production builds, you'd typically build the app first
    # RUN npm run build

    CMD ["npm", "run", "dev"] 