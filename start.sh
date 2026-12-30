#!/bin/bash

###########################################################################################
# A script to build and run the Serverless API using HTTPS locally using Serverless Offline
###########################################################################################

cd "$(dirname "${BASH_SOURCE[0]}")"

#
# Ensure that the development configuration is used
#
cp environments/dev.config.json ./api.config.json

#
# Create SSL certificates if required
#
./certs/create.sh
if [ $? -ne 0 ]; then
  exit 1
fi

#
# Run the API gateway unless we are already running a token handler
#
if [ "$(docker compose ls | grep tokenhandler)" == '' ]; then
  ./gateway/start.sh
  if [ $? -ne 0 ]; then
    exit 1
  fi
fi

#
# Call a shared script to do the work
#
./run_api.sh
