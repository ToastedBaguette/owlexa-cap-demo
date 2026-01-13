#!/bin/bash

version=$(cat VERSION)
docker_registry='asia-southeast2-docker.pkg.dev/arched-jetty-392811/mta-docker'
artifact_id='healthcare-analytics/claim-analytics-web'
full_version=$version

# build the docker image

docker build --platform=linux/amd64 --no-cache -f Dockerfile -t $docker_registry/$artifact_id:$full_version .

docker push $docker_registry/$artifact_id:$full_version