import { defineConfig } from "@latticexyz/config";

export default defineConfig({
  tables: {
    RatioConfig: {
      keySchema: {
        smartObjectId: "uint256",
        inventoryItemIdIn: "uint256",
      },
      valueSchema: {
        inventoryItemIdOut: "uint256",
        ratioIn: "uint64",
        ratioOut: "uint64",
      },
    },
  },
  indexer: {
    url: "http://localhost:3001",
    jsonRpcUrl: "http://localhost:8545",
  },
});
