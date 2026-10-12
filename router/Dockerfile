FROM ghcr.io/apollographql/router:v1.57.0
# The ECS task health check uses curl, which the base image does not ship
USER root
RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*
USER router
# supergraph.graphql is composed by rover in CI/CD before this image is built
COPY supergraph.graphql /dist/schema/supergraph.graphql
COPY router/router.yaml /dist/config/router.yaml
