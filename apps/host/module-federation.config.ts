import { createModuleFederationConfig } from "@module-federation/enhanced";

export const config = createModuleFederationConfig({
  name: "mf_host",
  filename: "remoteEntry.js",
  remotes: {
    "@mfe/remote": "mfe_remote@http://localhost:3001/remoteEntry.js"
  },
  shared: {
    react: {
      singleton: true,
      requiredVersion: "^19.2.1"
    },
    "react-dom": {
      singleton: true,
      requiredVersion: "^19.2.1"
    }
  }
});
