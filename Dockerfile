FROM node:24-bookworm-slim
WORKDIR /app
EXPOSE 4321
CMD ["sh", "-c", "rm -f .astro/dev.json; [ -d node_modules ] || npm ci; npm run dev"]
