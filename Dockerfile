### STAGE 1: Build ###
FROM node:8.17.0 AS build

WORKDIR /app
COPY . .

# Install exact Angular CLI version globally
RUN npm install -g @angular/cli

# Install TypeScript & Node types at safe versions
# RUN npm install typescript@3.9.10 --save-dev
# RUN npm install @types/node@8.10.66 --save-dev

# Install dependencies using legacy-peer-deps to avoid incompatibility
# RUN npm install --legacy-peer-deps

# Build Angular app for production
RUN npm run build:prod

### STAGE 2: Serve with Nginx ###
FROM nginx:alpine AS production

# Copy build output from previous stage
COPY --from=build /app/dist/ /usr/share/nginx/html/

# Custom nginx config (optional)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
