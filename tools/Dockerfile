FROM ruby:3.3-slim
RUN apt-get update && apt-get install -y --no-install-recommends build-essential git cmake pkg-config libssl-dev zlib1g-dev && rm -rf /var/lib/apt/lists/*
WORKDIR /gems
COPY Gemfile .
RUN bundle install
WORKDIR /site
