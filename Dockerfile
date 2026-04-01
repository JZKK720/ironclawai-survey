FROM nginx:1.27-alpine

WORKDIR /usr/share/nginx/html

COPY index.html ./index.html
COPY legal.html ./legal.html
COPY styles.css ./styles.css
COPY app.js ./app.js
COPY README.md ./README.md
COPY CONTRIBUTING.md ./CONTRIBUTING.md
COPY BRANDING.md ./BRANDING.md
COPY TRADEMARKS.md ./TRADEMARKS.md
COPY LICENSE ./LICENSE
COPY NOTICE ./NOTICE

EXPOSE 80