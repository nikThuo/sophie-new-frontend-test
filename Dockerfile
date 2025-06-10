### STAGE 1: Build ###
FROM node:8 AS build

WORKDIR /app
COPY . .

# Install Angular CLI and dependencies
RUN npm install -g @angular/cli@1.7.4
RUN npm install typescript@2.6.2 --save-dev
RUN npm install @types/node@8.10.66 --save-dev
RUN npm install --legacy-peer-deps

# Build the Angular app for production
RUN npm run build:prod

### STAGE 2: Serve with Nginx ###
FROM nginx:alpine AS production

# Copy build output from Angular
COPY --from=build /app/dist/ /usr/share/nginx/html/

# Custom nginx config (optional)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
