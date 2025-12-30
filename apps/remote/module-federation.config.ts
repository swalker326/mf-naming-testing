import { createModuleFederationConfig } from "@module-federation/enhanced";

export const config = createModuleFederationConfig({
  name: "mfe_remote",
  filename: "remoteEntry.js",
  exposes: {
    "./Remote": "./src/Remote"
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
