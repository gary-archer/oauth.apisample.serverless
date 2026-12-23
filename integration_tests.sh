#!/bin/bash

##############################################################################
# A script to run the suite of integration tests to verify security conditions
##############################################################################

cd "$(dirname "${BASH_SOURCE[0]}")"

#
# Tell Node.js to trust the development root CA
#
export NODE_EXTRA_CA_CERTS="$(pwd)/certs/authsamples-dev.ca.crt"

#
# Run the suite of integration tests
#
cd test
npx vitest --run --reporter=verbose ./integrationTests.ts
