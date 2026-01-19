FROM jenkins/inbound-agent:latest-jdk17

USER root
RUN apt-get update && apt-get install -y git curl ca-certificates \
  && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
  && apt-get install -y nodejs \
  && node -v && npm -v && git --version \
  && rm -rf /var/lib/apt/lists/*

USER jenkins
