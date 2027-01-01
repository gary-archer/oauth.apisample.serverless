# Final Serverless API 

[![Codacy Badge](https://api.codacy.com/project/badge/Grade/4693359edb364b419ec889b920da08b3)](https://app.codacy.com/gh/gary-archer/oauth.apisample.serverless?utm_source=github.com&utm_medium=referral&utm_content=gary-archer/oauth.apisample.serverless&utm_campaign=Badge_Grade)

[![Known Vulnerabilities](https://snyk.io/test/github/gary-archer/oauth.apisample.serverless/badge.svg?targetFile=package.json)](https://snyk.io/test/github/gary-archer/oauth.apisample.serverless?targetFile=package.json)
 
The Serverless OAuth secured Node.js API code sample:

- The API takes finer control over claims-based authorization to enable security with good manageability.
- The API uses structured logging and log aggregation, for the best supportability.

### API Behaviors

The API can run as part of an OAuth end-to-end setup, to serve my blog's frontend clients.  
Running the API in this manner forces it to be consumer-focused to its clients:

![SPA and API](./images/spa-and-api.png)

The API uses productive test-driven development and mocks the authorization server.  
Tests send user-level access tokens to the API to verify all security conditions.  

![Test Driven Development](./images/tests.png)

The API also writes structured JSON technical support and audit logs.  
The logs include identity attributes from OAuth JWT access tokens.  

## Local Development Quick Start

Run the code sample from a terminal on Linux, macOS or Windows (with Git bash).  
The API uses [Real World OAuth Development URLs](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/oauth-domain-setup.mdx) on a local computer.  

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

Some clients may need to configure [HTTPS Trust](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/developer-ssl-setup.mdx#configure-operating-system-trust) for the following SSL root certificate:

```text
./certs/authsamples-dev.ca.crt
```

### Run the Code

Run the API in Serverless Offline on port 8000 for development:

```bash
./start.sh
```

The script also runs an Apache APISIX API gateway that exposes the API at an HTTPS public URL:

- *https://api.authsamples-dev.com:444/investments*.  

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

### Free Resources

Run the following script to free resources after testing:

```bash
./teardown.sh
```

## Programming Languages

* The API uses Node.js, TypeScript and the Serverless framework.

## Cloud Infrastructure

I deploy the API to AWS to use low cost hosting and enable any blog reader to run frontend OAuth code samples:

- Route 53 provides the DNS hostname for https://api.authsamples.com.
* The AWS API Gateway provides the internet API entry point.
- Certificate Manager issues and auto renews the API's SSL certificate.
* The API writes immediate logs to CloudWatch.

## Further Information

- The [Serverless API](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/serverless-api-overview.mdx) posts explain the setup and OAuth integration.  
- The [API Journey - Server Side](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/api-journey-server-side.mdx) post provides details on reliability behaviors.
