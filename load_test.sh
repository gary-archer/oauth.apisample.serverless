#!/bin/bash

#################################################################
# A script to run the load test to ensure no API concurrency bugs
#################################################################

cd "$(dirname "${BASH_SOURCE[0]}")"

#
# Tell Node.js to trust the development root CA
#
export NODE_EXTRA_CA_CERTS="$(pwd)/certs/authsamples-dev.ca.crt"

#
# Run the load test
#
cd test
npx vitest --run --reporter=minimal --disableConsoleIntercept ./loadTest.ts
