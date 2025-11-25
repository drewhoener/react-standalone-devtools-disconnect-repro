## Repro Repository for Standalone Devtools Disconnect

When using standalone devtools and attempting to inspect a component with large props or memoized data, the devtools disconnects.

Usage:

``` bash
# If not installed
[p]npm install -g react-devtools@latest

# Install and run the dev server
[p]npm install
[p]npm run dev
```

The `index.html` is set up to work with standalone devtools at `localhost:8097`.

Attempting to inspect `LargeComponentGraph` should disconnect the devtools.

Tested on macOS Tahoe 26.1
