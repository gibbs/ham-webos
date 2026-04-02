# Ham webOS

[![Test](https://github.com/gibbs/ham-webos/actions/workflows/test.yml/badge.svg)](https://github.com/gibbs/ham-webos/actions/workflows/test.yml)

A minimal webOS wrapper for ham-nextjs.

## Setup

Install project dependencies with Node v18

```bash
npm i
```

Install the webOS CLI:

```bash
npm i -g @webos-tools/cli
```

Enable Developer Mode on the TV. Add the TV as a CLI device:

```bash
ares-setup-device --add tv
```

Check the device list:

```bash
ares-setup-device --list
```

## Build

```bash
npm run package
```

## Install

Install:

```bash
APP_VERSION=1.0.0 npm run device:install
```

Launch:

```bash
npm run device:launch
```

Remove:

```bash
npm run device:remove
```

## Test

```bash
npm run test
```
