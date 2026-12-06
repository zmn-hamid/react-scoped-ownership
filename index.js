import scopedOwnershipRule from "./eslint/scoped-ownership.js";

const plugin = {
  meta: {
    name: "eslint-plugin-scoped-ownership",
  },
  rules: {
    "scoped-ownership": scopedOwnershipRule,
  },
};

export { scopedOwnershipRule };
export default plugin;
