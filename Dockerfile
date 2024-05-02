# Node.js builder stage (unchanged)
FROM node:alpine AS builder
WORKDIR /usr/src/app
COPY package.json yarn.lock ./
RUN yarn install --cache-dir /usr/local/yarn/cache

# Copy all other project files
COPY . .

# Run ESLint to fix any fixable errors (if desired)
# RUN yarn eslint --fix src/service-worker.js

# Build the React app for production
RUN yarn build

# Production stage
FROM nginx:alpine
COPY --from=builder /usr/src/app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
