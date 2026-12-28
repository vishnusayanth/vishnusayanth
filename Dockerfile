FROM nginx:alpine

# Copy static website files
COPY index.html icon.png robots.txt /usr/share/nginx/html/
COPY snow /usr/share/nginx/html/snow/
COPY assets /usr/share/nginx/html/assets/

# Copy Nginx reverse-proxy template and startup script
COPY nginx.conf.template /etc/nginx/nginx.conf.template
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Default port matches K3s Service (targetPort: 3000) and docker-compose; overridable via PORT
ENV PORT=3000
ENV API_BASE_URL=http://localhost:8000/hobby

EXPOSE 3000

ENTRYPOINT ["/docker-entrypoint.sh"]
