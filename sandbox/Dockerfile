FROM alpine:latest

# Install GCC and build tools
RUN apk add --no-cache \
    g++ \
    gcc \
    libc-dev \
    libstdc++ \
    bash

# Create a non-root user
RUN adduser -D runner
USER runner
WORKDIR /home/runner

# No default command, we will run logic via docker exec or CMD overrides
CMD ["/bin/bash"]
