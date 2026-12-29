# Final Serverless API 

[![Codacy Badge](https://api.codacy.com/project/badge/Grade/4693359edb364b419ec889b920da08b3)](https://app.codacy.com/gh/gary-archer/oauth.apisample.serverless?utm_source=github.com&utm_medium=referral&utm_content=gary-archer/oauth.apisample.serverless&utm_campaign=Badge_Grade)

[![Known Vulnerabilities](https://snyk.io/test/github/gary-archer/oauth.apisample.serverless/badge.svg?targetFile=package.json)](https://snyk.io/test/github/gary-archer/oauth.apisample.serverless?targetFile=package.json)
 
The Serverless OAuth secured Node.js API code sample:

- The API users a zero trust approach and does its own JWT access token validation.
- The API takes control over OAuth claims-based authorization to enable security with good manageability.
- The API uses JSON request logging and can use log aggregation, for the best supportability.

### API Behaviors

The API can run as part of an OAuth end-to-end setup, to serve my blog's frontend clients.\
Running the API in this manner forces it to be consumer-focused to its clients:

![SPA and API](./images/spa-and-api.png)

The API uses productive test-driven development and mocks the authorization server.  
Tests send user-level access tokens to the API to verify all security conditions.  

![Test Driven Development](./images/tests.png)

The API also writes structured JSON technical support and audit logs.  
The logs include identity attributes from OAuth JWT access tokens.  

## Local Development Quick Start

Run the code sample from a terminal on Linux, macOS or Windows (with Git bash).  
The API uses [Real World OAuth Development URLs](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/oauth-infrastructure-setup.mdx) on a local computer.  

### Prerequisites

Your local computer must have the following tools:

- Node.js 26+
- OpenSSL 3+
- Docker and Docker Compose

### Administrator Setup

You must use admin permissions to configure infrastructure before you run the code.  
First, add DNS entries to your `/etc/hosts` file:

```bash
127.0.0.1 localhost api.authsamples-dev.com login.authsamples-dev.com
```

Then specify a secrets folder and create development certificates:

```bash
export SECRETS_FOLDER="$HOME/secrets"
mkdir -p "$SECRETS_FOLDER"
./certs/create.sh
```

If required, configure [HTTPS Trust](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/developer-ssl-setup.mdx#configure-operating-system-trust) for the SSL root certificate at the following location:

```text
./certs/authsamples-dev.ca.crt
```

### Run the Code

Then run the API using Serverless Offline as an HTTP host, which does not require admin permissions.  
The script also runs an API gateway that exposes the API at *https://api.authsamples-dev.com:444/investments*.  

```bash
./start.sh
```

### Test the API

Stop the API, then re-run it with a test configuration:

```bash
./testsetup.sh
```

Then run integration tests and a load test:

```bash
./integration_tests.sh
./load_test.sh
```

## Further Information

* See the [API Journey - Server Side](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/api-journey-server-side.mdx) for further information on the API's desired behaviour.
* See the [Serverless API Overview](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/serverless-api-overview.mdx) for further details on the API development and deployment details.

## Programming Languages

* The API uses Node.js, TypeScript and the Serverless framework.

## Infrastructure

* The [jose](https://github.com/panva/jose) library manages in-memory JWT validation.
* AWS Route 53 provides custom hosting domains.
* AWS Certificate Manager issues and auto-renews the API's SSL certificate.
* AWS Cognito is the API's default authorization server.
* Apache APISIX exposes the API at an HTTPS URL during development.
* The AWS API Gateway provides the internet API entry point.
* The API outputs logs to CloudWatch and they could be shipped to a log aggregation system.
